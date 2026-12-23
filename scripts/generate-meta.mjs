import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

function readEnvFile(filePath) {
  if (!existsSync(filePath)) return {};
  const out = {};
  for (const line of readFileSync(filePath, 'utf-8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    out[key] = val;
  }
  return out;
}

const root = fileURLToPath(new URL('..', import.meta.url));
const envLocal = readEnvFile(resolve(root, '.env.local'));
const envDefault = readEnvFile(resolve(root, '.env'));

const rawSiteUrl =
  process.env.VITE_SITE_URL ||
  envLocal.VITE_SITE_URL ||
  envDefault.VITE_SITE_URL ||
  'https://melese-tesfa.vercel.app';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

const today = new Date().toISOString().slice(0, 10);

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

writeFileSync(resolve(root, 'public/robots.txt'), robotsTxt, 'utf-8');
writeFileSync(resolve(root, 'public/sitemap.xml'), sitemapXml, 'utf-8');
console.log(`Generated robots.txt & sitemap.xml for ${SITE_URL}`);
