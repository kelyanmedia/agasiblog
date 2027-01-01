// Просмотр статьи для админки: на вход JSON { body, slug }, на выход { html, toc }. Разметка та же, что на сайте.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mdToHtml } from './md.mjs';
const { body = '', slug = '' } = JSON.parse(fs.readFileSync(0, 'utf8'));
const { html, toc } = mdToHtml(String(body).replace(/\r\n?/g, '\n'), String(slug), path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
process.stdout.write(JSON.stringify({ html, toc }));
