import { getProducts, getProjects, getPosts, getPartners } from '../lib/wordpress';

const SITE_URL = import.meta.env.SITE_URL || 'http://45.114.124.25';

export async function GET() {
  const [products, projects, posts, partners] = await Promise.all([
    getProducts(),
    getProjects(),
    getPosts(),
    getPartners()
  ]);

  const urls = [
    { loc: SITE_URL, lastmod: new Date().toISOString() },
    { loc: `${SITE_URL}/about`, lastmod: new Date().toISOString() },
    { loc: `${SITE_URL}/contact`, lastmod: new Date().toISOString() },
    { loc: `${SITE_URL}/downloads`, lastmod: new Date().toISOString() },
    { loc: `${SITE_URL}/factory`, lastmod: new Date().toISOString() },
    { loc: `${SITE_URL}/products`, lastmod: new Date().toISOString() },
    { loc: `${SITE_URL}/projects`, lastmod: new Date().toISOString() },
    { loc: `${SITE_URL}/news`, lastmod: new Date().toISOString() },
    ...products.map(p => ({
      loc: `${SITE_URL}/products/${p.slug}`,
      lastmod: new Date().toISOString()
    })),
    ...projects.map(p => ({
      loc: `${SITE_URL}/projects/${p.slug}`,
      lastmod: new Date().toISOString()
    })),
    ...posts.map(p => ({
      loc: `${SITE_URL}/news/${p.slug}`,
      lastmod: p.modified || new Date().toISOString()
    })),
    ...partners.map(p => ({
      loc: `${SITE_URL}/partners/${p.slug}`,
      lastmod: new Date().toISOString()
    }))
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${url.loc === SITE_URL ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600'
    }
  });
}
