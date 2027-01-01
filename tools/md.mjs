// Маленький разбор Markdown для статей. Блоки: :::steps, :::bars (рисуются картинкой), :::prompt, :::tip, :::warn, :::check
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const figId = (type, title, rows) => crypto.createHash('sha1').update(JSON.stringify([type, title, rows])).digest('hex').slice(0, 8);
const TR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' };
const slugify = (s) => s.toLowerCase().replace(/[а-яё]/g, (c) => TR[c]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export function parseArticle(src, file = '') {
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('Нет шапки --- в ' + file);
  const a = {};
  for (const line of m[1].split('\n')) { const i = line.indexOf(':'); if (i > 0) a[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  a.body = m[2].trim();
  a.chars = a.body.replace(/^:::.*$/gm, '').replace(/\]\([^)]*\)/g, '').replace(/[#*`|[\]_>]/g, '').replace(/\s+/g, ' ').length;
  a.figs = [...a.body.matchAll(/^:::(steps|bars) (.*)\n([\s\S]*?)\n:::$/gm)].map(([, type, title, body]) => { const rows = body.split('\n').map((r) => r.split('|').map((x) => x.trim())); return { type, title, rows, id: figId(type, title, rows) }; });
  return a;
}
const safeUrl = (u) => !/^\s*(javascript|data|vbscript):/i.test(u);
const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => !safeUrl(u) ? t : `<a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(«])\*([^*\n]+)\*/g, '$1<em>$2</em>');

// схема, для которой нет нарисованной картинки (статья из админки): собирается прямо в странице
const liveFig = (type, head, rows, unit, cap) => {
  if (type === 'steps') return `<figure class="fig"><b class="fig__t">${esc(head)}</b><ol class="fig__steps">${rows.map((r) => `<li><b>${esc(r[0])}</b>${r[1] ? `<span>${esc(r[1])}</span>` : ''}</li>`).join('')}</ol>${cap}</figure>`;
  const v = rows.map((r) => parseFloat(String(r[1]).replace(/\s/g, '').replace(',', '.')) || 0), m = Math.max(...v, 1e-9);
  return `<figure class="fig"><b class="fig__t">${esc(head)}</b><ul class="fig__bars">${rows.map((r, i) => `<li><span>${esc(r[0])}</span><i style="width:${Math.max(2, v[i] / m * 100).toFixed(1)}%"></i><b>${esc(r[1] || '')} ${esc(unit)}</b></li>`).join('')}</ul>${cap}</figure>`;
};

export function mdToHtml(md, slug, root) {
  const L = md.split('\n'), out = [], toc = [], faq = [], used = {};
  let i = 0, inFaq = false, q = null;
  const id = (t) => { let s = slugify(t) || 'r'; used[s] = (used[s] || 0) + 1; return used[s] > 1 ? `${s}-${used[s]}` : s; };
  const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '');
  const list = (re, tag) => { const items = []; while (i < L.length && re.test(L[i])) { let t = L[i++].replace(re, ''); while (i < L.length && /^\s{2,}\S/.test(L[i])) t += ' ' + L[i++].trim(); items.push(t); } if (inFaq && q) q.a += ' ' + items.map(plain).join(' '); return `<${tag}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${tag}>`; };
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^:::(\w+)\s*(.*)$/))) {
      const [, type, title] = m, body = []; i++;
      while (i < L.length && L[i] !== ':::') body.push(L[i++]);
      i++;
      if (type === 'steps' || type === 'bars') {
        const rows = body.map((r) => r.split('|').map((x) => x.trim()));
        const [head, unit = '', source = ''] = title.split('|').map((x) => x.trim());
        const alt = head + ': ' + rows.map((r) => r.join(' — ') + (type === 'bars' && unit ? ` ${unit}` : '')).join('; ');
        const src = `assets/img/blog/${slug}/${figId(type, title, rows)}.jpg`;
        if (root && !fs.existsSync(path.join(root, src))) { out.push(liveFig(type, head, rows, unit, source ? `<figcaption>${inline(source)}</figcaption>` : '')); continue; }
        out.push(`<figure><img src="${src}" width="1200" height="${figHeight(type, rows)}" alt="${esc(alt)}" loading="lazy"><figcaption>${esc(head)}${source ? `. ${inline(source)}` : ''}</figcaption></figure>`);
      } else if (type === 'prompt') out.push(`<div class="promptbox"><div class="promptbox__h"><b>${esc(title || 'Промпт')}</b><button type="button" data-copy>Скопировать</button></div><pre>${esc(body.join('\n').trim())}</pre></div>`);
      else if (type === 'check') out.push(`<div class="checkbox"><b>${esc(title)}</b><ul>${body.filter((x) => x.trim()).map((x) => `<li>${inline(x.replace(/^[-*]\s*/, ''))}</li>`).join('')}</ul></div>`);
      else out.push(`<div class="note note--${type}">${title ? `<b>${esc(title)}</b>` : ''}${body.join('\n').split(/\n\s*\n/).map((p) => `<p>${inline(p.replace(/\n/g, ' '))}</p>`).join('')}</div>`);
      continue;
    }
    if ((m = l.match(/^(##+)\s+(.*)$/))) {
      i++;
      if (m[1] === '##') { inFaq = /^Частые вопросы/i.test(m[2]); q = null; const h = id(m[2]); toc.push({ id: h, text: m[2] }); out.push(`<h2 id="${h}">${inline(m[2])}</h2>`); }
      else { if (inFaq) { q = { q: plain(m[2]), a: '' }; faq.push(q); } out.push(`<h3>${inline(m[2])}</h3>`); }
      continue;
    }
    if ((m = l.match(/^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/))) {
      i++;
      const size = m[2].match(/-(\d+)x(\d+)\.\w+$/);
      if (safeUrl(m[2])) out.push(`<figure><img src="${esc(m[2])}"${size ? ` width="${size[1]}" height="${size[2]}"` : ''} alt="${esc(m[1])}" loading="lazy">${m[1] ? `<figcaption>${esc(m[1])}</figcaption>` : ''}</figure>`);
      continue;
    }
    if (/^\|/.test(l)) {
      const rows = []; while (i < L.length && /^\|/.test(L[i])) rows.push(L[i++].replace(/^\||\|$/g, '').split('|').map((x) => x.trim()));
      const body = rows.slice(2);
      out.push(`<div class="tbl"><table><thead><tr>${rows[0].map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^[-*]\s+/.test(l)) { out.push(list(/^[-*]\s+/, 'ul')); continue; }
    if (/^\d+\.\s+/.test(l)) { out.push(list(/^\d+\.\s+/, 'ol')); continue; }
    if (/^>\s?/.test(l)) { const b = []; while (i < L.length && /^>\s?/.test(L[i])) b.push(L[i++].replace(/^>\s?/, '')); out.push(`<blockquote><p>${inline(b.join(' '))}</p></blockquote>`); continue; }
    const b = []; while (i < L.length && L[i].trim() && !/^(:::|##|!\[|\||[-*]\s|\d+\.\s|>)/.test(L[i])) b.push(L[i++]);
    if (!b.length) { b.push(L[i++]); }
    const t = b.join(' '); if (inFaq && q) q.a += (q.a ? ' ' : '') + plain(t);
    out.push(`<p>${inline(t)}</p>`);
  }
  faq.forEach((f) => { f.a = f.a.trim(); });
  return { html: out.join('\n'), toc, faq };
}
// высота картинки известна заранее, чтобы страница не прыгала при загрузке
export const figHeight = (type, rows) => (type === 'bars' ? 190 + rows.length * 84 : 190 + Math.ceil(rows.length / 3) * 250);
