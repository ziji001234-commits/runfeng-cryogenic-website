#!/usr/bin/env node
import { execSync } from 'child_process';
import { readdirSync, statSync, readFileSync, existsSync, writeFileSync } from 'fs';
import { join, relative, sep, extname } from 'path';

const REMOTE_HOST = 'root@45.114.124.25';
const REMOTE_PATH = '/var/www/runfeng/app';
const LOCAL_DIST = 'dist';
const CACHE_FILE = '.deploy-cache.json';

const CORE_EXTENSIONS = ['.html', '.js', '.css', '.xml', '.json', '.mjs'];

function getLocalFiles(dir, files = []) {
  const items = readdirSync(dir);
  for (const item of items) {
    const fullPath = join(dir, item);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      getLocalFiles(fullPath, files);
    } else {
      const ext = extname(item);
      if (CORE_EXTENSIONS.includes(ext)) {
        files.push({
          path: relative(LOCAL_DIST, fullPath).split(sep).join('/'),
          mtime: stat.mtime.getTime(),
          size: stat.size
        });
      }
    }
  }
  return files;
}

function loadCache() {
  if (existsSync(CACHE_FILE)) {
    return JSON.parse(readFileSync(CACHE_FILE, 'utf8'));
  }
  return {};
}

function saveCache(cache) {
  writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2));
}

function uploadFile(localPath) {
  const localFilePath = join(LOCAL_DIST, localPath).split(sep).join('/');
  const remoteDir = localPath.split('/').slice(0, -1).join('/');
  const fullRemoteDir = remoteDir ? `${REMOTE_PATH}/${remoteDir}` : REMOTE_PATH;
  
  try {
    execSync(`ssh ${REMOTE_HOST} "mkdir -p '${fullRemoteDir}'"`, { 
      stdio: 'pipe',
      shell: 'powershell.exe'
    });
    execSync(`scp "${localFilePath}" ${REMOTE_HOST}:${REMOTE_PATH}/${localPath}`, { 
      stdio: 'pipe',
      shell: 'powershell.exe'
    });
    return true;
  } catch (e) {
    return false;
  }
}

console.log('\n🔍 Scanning core files (HTML/JS/CSS/XML/JSON)...\n');

const localFiles = getLocalFiles(LOCAL_DIST);
const cache = loadCache();
const changed = [];

for (const file of localFiles) {
  const cached = cache[file.path];
  if (!cached || cached.mtime !== file.mtime || cached.size !== file.size) {
    changed.push(file.path);
  }
}

if (changed.length === 0) {
  console.log('✅ No changes detected.\n');
  process.exit(0);
}

console.log(`📦 Uploading ${changed.length} changed files:\n`);

let uploaded = 0;
for (const file of changed) {
  process.stdout.write(`  ⬆️  ${file} ... `);
  if (uploadFile(file)) {
    console.log('✅');
    uploaded++;
  } else {
    console.log('❌');
  }
}

const newCache = {};
for (const file of localFiles) {
  newCache[file.path] = { mtime: file.mtime, size: file.size };
}
saveCache(newCache);

console.log(`\n✅ Deployed ${uploaded}/${changed.length} files.\n`);
