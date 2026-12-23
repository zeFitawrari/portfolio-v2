import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE_URL } from './generate-meta.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const distHtmlPath = resolve(root, 'dist/index.html');
const ssrEntryPath = resolve(root, 'dist-ssr/entry-server.js');

const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

// Sanity check: Hero section must never contain opacity:0 on headline or LCP photo
const heroMatch = appHtml.match(/<section[^>]*id="hero"[\s\S]*?<\/section>/);
if (!heroMatch) {
  throw new Error('Prerender verification failed: #hero section missing from SSR output.');
}
if (/opacity:\s*0\b/.test(heroMatch[0])) {
  throw new Error('Prerender verification failed: found opacity:0 inside #hero SSR HTML.');
}

let html = readFileSync(distHtmlPath, 'utf-8');
html = html.replaceAll('__SITE_URL__', SITE_URL);
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

writeFileSync(distHtmlPath, html, 'utf-8');
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });

console.log(
  `Prerendered dist/index.html (${(Buffer.byteLength(html, 'utf-8') / 1024).toFixed(2)} KB) with SITE_URL=${SITE_URL}`
);
