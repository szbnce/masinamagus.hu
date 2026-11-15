// IndexNow (Bing, Yandex) — a dist/sitemap.xml URL-jeit küldi be.
// Használat élesítés UTÁN: npm run build && node scripts/indexnow.mjs
import { readFileSync } from 'node:fs';

const HOST = 'masinamagus.hu';
const KEY = 'efc2cb57c1dbbf040a1609ec9f17e803';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const xml = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const urlList = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error('Üres sitemap — előbb: npm run build');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
});
console.log(`IndexNow: ${urlList.length} URL, HTTP ${res.status} ${res.statusText}`);
if (!res.ok && res.status !== 202) process.exit(1);
