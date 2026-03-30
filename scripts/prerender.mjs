import fs from 'node:fs/promises';
import path from 'node:path';
import { posts } from '../src/data/posts.js';
import {
  SITE_NAME,
  SITE_URL,
  AUTHOR,
  getAboutMeta,
  getBlogMeta,
  getHomeMeta,
  getNotFoundMeta,
  getPostMeta,
} from '../src/data/site.js';

const DIST_DIR = path.resolve('dist');
const INDEX_PATH = path.join(DIST_DIR, 'index.html');
const TODAY = new Date();
const TODAY_ISO = TODAY.toISOString().slice(0, 10);

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll('"', '&quot;');
}

function serializeJsonLd(meta) {
  return JSON.stringify(
    Array.isArray(meta.ldJson)
      ? { '@context': 'https://schema.org', '@graph': meta.ldJson }
      : meta.ldJson
  );
}

function replaceTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function applyMetaToHtml(template, meta) {
  let html = template;

  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  html = replaceTag(html, /<meta\s+name="description"[\s\S]*?\/?>/, `<meta name="description" content="${escapeAttribute(meta.description)}" />`);
  html = replaceTag(html, /<meta\s+name="keywords"[\s\S]*?\/?>/, `<meta name="keywords" content="${escapeAttribute(meta.keywords || '')}" />`);
  html = replaceTag(html, /<meta\s+name="author"[\s\S]*?\/?>/, `<meta name="author" content="${escapeAttribute(meta.author || AUTHOR.name)}" />`);
  html = replaceTag(html, /<meta\s+name="robots"[\s\S]*?\/?>/, `<meta name="robots" content="${escapeAttribute(meta.robots || 'index,follow')}" />`);
  html = replaceTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${escapeAttribute(meta.canonical)}" />`);
  html = replaceTag(html, /<meta\s+property="og:type"[\s\S]*?\/?>/, `<meta property="og:type" content="${escapeAttribute(meta.ogType || 'website')}" />`);
  html = replaceTag(html, /<meta\s+property="og:site_name"[\s\S]*?\/?>/, `<meta property="og:site_name" content="${escapeAttribute(SITE_NAME)}" />`);
  html = replaceTag(html, /<meta\s+property="og:title"[\s\S]*?\/?>/, `<meta property="og:title" content="${escapeAttribute(meta.title)}" />`);
  html = replaceTag(html, /<meta\s+property="og:description"[\s\S]*?\/?>/, `<meta property="og:description" content="${escapeAttribute(meta.description)}" />`);
  html = replaceTag(html, /<meta\s+property="og:url"[\s\S]*?\/?>/, `<meta property="og:url" content="${escapeAttribute(meta.url)}" />`);
  html = replaceTag(html, /<meta\s+property="og:image"[\s\S]*?\/?>/, `<meta property="og:image" content="${escapeAttribute(meta.image)}" />`);
  html = replaceTag(html, /<meta\s+name="twitter:title"[\s\S]*?\/?>/, `<meta name="twitter:title" content="${escapeAttribute(meta.title)}" />`);
  html = replaceTag(html, /<meta\s+name="twitter:description"[\s\S]*?\/?>/, `<meta name="twitter:description" content="${escapeAttribute(meta.description)}" />`);
  html = replaceTag(html, /<meta\s+name="twitter:image"[\s\S]*?\/?>/, `<meta name="twitter:image" content="${escapeAttribute(meta.image)}" />`);
  html = replaceTag(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${serializeJsonLd(meta)}</script>`
  );

  return html;
}

async function writeRouteHtml(routePath, meta, template) {
  const routeDir = routePath === '/' ? DIST_DIR : path.join(DIST_DIR, routePath.replace(/^\//, ''));
  const htmlPath = routePath === '/' ? path.join(DIST_DIR, 'index.html') : path.join(routeDir, 'index.html');

  if (routePath !== '/') {
    await fs.mkdir(routeDir, { recursive: true });
  }

  await fs.writeFile(htmlPath, applyMetaToHtml(template, meta), 'utf8');
}

function buildSitemapXml() {
  const entries = [
    { path: '/', lastmod: TODAY_ISO, changefreq: 'daily', priority: '1.0' },
    { path: '/blog', lastmod: TODAY_ISO, changefreq: 'daily', priority: '0.9' },
    { path: '/about', lastmod: TODAY_ISO, changefreq: 'monthly', priority: '0.7' },
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      lastmod: post.dateISO,
      changefreq: 'monthly',
      priority: '0.8',
      post,
    })),
  ];

  const newsCutoff = TODAY.getTime() - 2 * 24 * 60 * 60 * 1000;

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${entries
  .map((entry) => {
    const absoluteUrl = `${SITE_URL}${entry.path}`;
    const publishedTime = entry.post ? Date.parse(`${entry.post.dateISO}T00:00:00Z`) : 0;
    const newsMarkup =
      entry.post && publishedTime >= newsCutoff
        ? `
    <news:news>
      <news:publication>
        <news:name>${SITE_NAME}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${entry.post.dateISO}</news:publication_date>
      <news:title>${escapeHtml(entry.post.title)}</news:title>
    </news:news>`
        : '';

    return `  <url>
    <loc>${absoluteUrl}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${newsMarkup}
  </url>`;
  })
  .join('\n')}
</urlset>
`;
}

function buildRssXml() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${SITE_NAME}</title>
    <link>${SITE_URL}</link>
    <description>${escapeHtml(getHomeMeta().description)}</description>
    <language>en-us</language>
    <lastBuildDate>${TODAY.toUTCString()}</lastBuildDate>
${posts
  .map((post) => `    <item>
      <title>${escapeHtml(post.title)}</title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid>${SITE_URL}/blog/${post.slug}</guid>
      <pubDate>${new Date(`${post.dateISO}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeHtml(post.excerpt)}</description>
      <category>${escapeHtml(post.category)}</category>
    </item>`)
  .join('\n')}
  </channel>
</rss>
`;
}

async function main() {
  const template = await fs.readFile(INDEX_PATH, 'utf8');

  await writeRouteHtml('/', getHomeMeta(), template);
  await writeRouteHtml('/blog', getBlogMeta(), template);
  await writeRouteHtml('/about', getAboutMeta(), template);

  for (const post of posts) {
    await writeRouteHtml(`/blog/${post.slug}`, getPostMeta(post), template);
  }

  const notFoundHtml = applyMetaToHtml(template, getNotFoundMeta());
  await fs.writeFile(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');
  await writeRouteHtml('/404', getNotFoundMeta(), template);

  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), buildSitemapXml(), 'utf8');
  await fs.writeFile(path.join(DIST_DIR, 'rss.xml'), buildRssXml(), 'utf8');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
