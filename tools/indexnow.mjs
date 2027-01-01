// Сообщает Яндексу, Bing и другим поисковикам о новых и изменённых страницах (протокол IndexNow).
// node tools/indexnow.mjs <файл-память>   — запускает server/deploy.sh после каждой выкладки
// Google этот протокол не поддерживает, он узнаёт о страницах из sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const memory = process.argv[2];
const { indexnow: key } = JSON.parse(fs.readFileSync(path.join(DIST, '../content/site.json'), 'utf8'));
const urls = [...fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const old = memory && fs.existsSync(memory) ? JSON.parse(fs.readFileSync(memory, 'utf8')) : {};
const now = {};
for (const u of urls) {
  const html = fs.readFileSync(path.join(DIST, new URL(u).pathname, 'index.html'), 'utf8');
  // сравниваем только содержание: заголовок, описание и основной блок
  const body = (html.match(/<title>[\s\S]*?<\/title>\s*<meta[^>]*>/) || [''])[0] + (html.match(/<main[\s\S]*<\/main>/) || [''])[0];
  now[u] = crypto.createHash('sha1').update(body).digest('hex');
}
const changed = urls.filter((u) => now[u] !== old[u]);
if (!changed.length) process.exit(0);
const host = new URL(urls[0]).hostname;
let ok = 0;
for (const api of ['https://yandex.com/indexnow', 'https://api.indexnow.org/indexnow']) {
  try {
    const r = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: changed }), signal: AbortSignal.timeout(20000) });
    console.log(`IndexNow ${new URL(api).hostname}: ${r.status}, страниц ${changed.length}`);
    if (r.ok) ok++;
  } catch (e) { console.log(`IndexNow ${new URL(api).hostname}: ${e.message}`); }
}
// запоминаем, только если хоть один поисковик принял список
if (ok && memory) fs.writeFileSync(memory, JSON.stringify(now));
