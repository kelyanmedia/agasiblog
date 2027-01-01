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
// уменьшенные обложки для карточек: в ленте блога их больше шестидесяти
for (const d of fs.readdirSync(path.join(ROOT, 'assets/img/blog'))) {
  const big = path.join(ROOT, 'assets/img/blog', d, 'cover.jpg'), small = big.replace('cover.jpg', 'cover-s.jpg');
  if (fs.existsSync(big) && (!fs.existsSync(small) || fs.statSync(small).mtimeMs < fs.statSync(big).mtimeMs)) { await run('sips', ['-Z', '640', '-s', 'format', 'jpeg', '-s', 'formatOptions', '70', big, '--out', small]); done++; }
}
// значки сайта из favicon.svg: поиску и телефонам нужны png и ico. Пересобираются, когда меняется svg
const svgFile = path.join(ROOT, 'assets/img/favicon.svg'), ico = path.join(ROOT, 'assets/img/favicon.ico');
if (!fs.existsSync(ico) || fs.statSync(ico).mtimeMs < fs.statSync(svgFile).mtimeMs) {
  const svg = fs.readFileSync(svgFile, 'utf8');
  const shoot = async (name, code) => {
    const page = path.join(tmp, name + '.html'), shot = path.join(tmp, name + '.png');
    fs.writeFileSync(page, `<style>*{margin:0}svg{display:block;width:512px;height:512px}</style>${code}`);
    await run(CHROME, ['--headless=new', '--hide-scrollbars', '--no-first-run', '--default-background-color=00000000', `--user-data-dir=${path.join(tmp, name)}`, '--window-size=512,512', `--screenshot=${shot}`, 'file://' + page]);
    return shot;
  };
  // iPhone скругляет углы сам, поэтому для него квадрат без скругления
  const [round, square] = await Promise.all([shoot('icon', svg), shoot('icon-ios', svg.replace(/ rx="[^"]*"/, ''))]);
  await run('sips', ['-z', '120', '120', round, '--out', path.join(ROOT, 'assets/img/favicon-120.png')]);
  await run('sips', ['-z', '180', '180', square, '--out', path.join(ROOT, 'assets/img/favicon-180.png')]);
  await run('sips', ['-z', '48', '48', round, '--out', path.join(tmp, '48.png')]);
  const png = fs.readFileSync(path.join(tmp, '48.png')), head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head[6] = 48; head[7] = 48; head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
  fs.writeFileSync(ico, Buffer.concat([head, png])); done++;
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Нарисовано картинок: ${done}`);
