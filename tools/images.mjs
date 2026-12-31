// Рисует обложки и схемы статей через установленный Chrome. Готовые картинки не перерисовывает.
// node tools/images.mjs          — только новые;  node tools/images.mjs --covers — заново все обложки
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArticle, figHeight } from './md.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const force = process.argv.includes('--covers');
const jobs = [];
const add = (file, size, data, always) => { const f = path.join(ROOT, file); if (!fs.existsSync(f) || always) jobs.push({ f, size, data }); };
add('assets/img/og.jpg', [1200, 630], { k: 'og' });
add('assets/img/agasi/avatar.jpg', [240, 240], { k: 'avatar' });
const dir = path.join(ROOT, 'content/articles');
for (const file of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
  const a = parseArticle(fs.readFileSync(path.join(dir, file), 'utf8'), file), slug = a.slug || file.replace(/\.md$/, ''), d = `assets/img/blog/${slug}`;
  add(`${d}/cover.jpg`, [1200, 675], { k: 'cover', slug, cat: a.cat, t: a.covertext }, force);
  for (const g of a.figs) { const [t, unit] = g.title.split('|').map((x) => x.trim()); add(`${d}/${g.id}.jpg`, [1200, figHeight(g.type, g.rows)], { k: g.type, t, unit, rows: g.rows }); }
}
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'covers-'));
const run = (cmd, args) => new Promise((ok, no) => execFile(cmd, args, { timeout: 60000 }, (e, o, s) => (e ? no(new Error(s || e)) : ok(o))));
let next = 0, done = 0;
async function worker(n) {
  while (next < jobs.length) {
    const { f, size, data } = jobs[next++], png = path.join(tmp, `${n}-${next}.png`);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    await run(CHROME, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--no-first-run', `--user-data-dir=${path.join(tmp, 'p' + n)}`, `--window-size=${size}`, '--virtual-time-budget=4000', `--screenshot=${png}`, `file://${encodeURI(path.join(HERE, 'render.html'))}#${encodeURIComponent(JSON.stringify(data))}`]);
    await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', png, '--out', f]);
    done++;
  }
}
await Promise.all([0, 1, 2, 3, 4].map(worker));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Нарисовано картинок: ${done}`);
