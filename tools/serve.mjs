#!/usr/bin/env node
/* Serveur de prévisualisation local, imite Cloudflare (/contact → contact.html, 404.html).
   Usage : node tools/serve.mjs [port]   puis ouvrir http://localhost:8080 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.argv[2]) || 8080;
const TYPES = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml', '.png':'image/png', '.webp':'image/webp', '.jpg':'image/jpeg', '.ico':'image/x-icon', '.woff2':'font/woff2', '.xml':'application/xml', '.txt':'text/plain; charset=utf-8', '.mp4':'video/mp4', '.webm':'video/webm' };
const exists = async (p) => { try { return (await stat(p)).isFile(); } catch { return false; } };

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path.includes('..') || /^\/(src|tools|docs|\.git)/.test(path)) { res.writeHead(403).end(); return; }
  let file = join(ROOT, path === '/' ? 'index.html' : path);
  if (!extname(file) && await exists(file + '.html')) file += '.html';
  let status = 200;
  if (!await exists(file)) { file = join(ROOT, '404.html'); status = 404; }
  try {
    const body = await readFile(file);
    res.writeHead(status, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404).end('404'); }
}).listen(PORT, () => console.log(`Prévisualisation : http://localhost:${PORT}`));
