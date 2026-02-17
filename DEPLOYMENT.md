# 自动化部署配置说明

## 问题原因

每次构建时，Astro 会生成带有不同哈希值的 CSS/JS 文件名。如果只上传 `index.html` 而没有上传对应的 CSS 文件，页面就会丢失样式。

## 解决方案

### 方案一：GitHub Actions 自动化部署（推荐）

这是最推荐的方案，每次 push 代码到 GitHub 后会自动构建并部署。

#### 设置步骤：

1. **在 GitHub 仓库中添加 Secrets**
   
   进入 GitHub 仓库 → Settings → Secrets and variables → Actions → New repository secret
   
   添加以下三个 secrets：
   
   | Secret 名称 | 值 |
   |------------|---|
   | `SSH_PRIVATE_KEY` | 你的 SSH 私钥内容（用于连接服务器） |
   | `REMOTE_HOST` | `45.114.124.25` |
   | `REMOTE_USER` | `root` |

2. **获取 SSH 私钥**
   
   如果你在本地可以使用 `ssh root@45.114.124.25` 连接服务器，说明你已经有了私钥。
   
   - Windows: 私钥通常在 `C:\Users\你的用户名\.ssh\id_rsa`
   - Mac/Linux: 私钥通常在 `~/.ssh/id_rsa`
   
   复制私钥的完整内容（包括 `-----BEGIN OPENSSH PRIVATE KEY-----` 和 `-----END OPENSSH PRIVATE KEY-----`）

3. **推送代码到 GitHub**
   
   ```bash
   git add .
   git commit -m "Add GitHub Actions deployment"
   git push origin main
   ```

4. **查看部署状态**
   
   进入 GitHub 仓库 → Actions 标签页，可以看到部署进度。

---

### 方案二：手动部署脚本

如果不使用 GitHub Actions，可以使用提供的部署脚本：

#### Windows:
```batch
.\deploy.bat
```

#### Mac/Linux:
```bash
chmod +x deploy.sh
./deploy.sh
```

---

### 方案三：一键部署命令

在项目根目录运行以下命令：

```bash
# 构建
npm run build

# 完整部署（Windows PowerShell）
scp dist/*.html root@45.114.124.25:/var/www/runfeng/app/
scp -r dist/_astro/* root@45.114.124.25:/var/www/runfeng/app/_astro/
scp -r dist/images/* root@45.114.124.25:/var/www/runfeng/app/images/
ssh root@45.114.124.25 "chown -R www-data:www-data /var/www/runfeng/app"
```

---

## 重要提示

1. **每次修改代码后都要完整部署**，不要只上传单个文件
2. **确保上传 `_astro` 目录**，这是 CSS/JS 文件所在位置
3. **清除浏览器缓存**查看效果：`Ctrl + F5`

---

## 文件说明

| 文件 | 说明 |
|------|------|
| `.github/workflows/deploy.yml` | GitHub Actions 自动化部署配置 |
| `deploy.bat` | Windows 手动部署脚本 |
| `deploy.sh` | Mac/Linux 手动部署脚本 |
