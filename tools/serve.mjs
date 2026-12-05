// Local static server that behaves like production hosting:
// brotli/gzip compression, cacheable assets, clean URLs, 404 page. Zero dependencies.
// Serves the repo root (the root is the website). Usage: node tools/serve.mjs [port]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { brotliCompressSync, gzipSync, constants } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
// Same rule as .vercelignore: sources, tooling and docs are never served
const PRIVATE = /^\/(src|tools|docs|research|design-system|node_modules|reports|test-results)(\/|$)|^\/(package(-lock)?\.json|CLAUDE\.md|README\.md|\.[^/]*)$/i;
const PORT = Number(process.argv[2] || process.env.PORT || 8080);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.webmanifest', '.xml', '.txt', '.svg']);

async function resolve(urlPath) {
  let p = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  let file = join(ROOT, p);
  if (!file.startsWith(ROOT)) return null;
  try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); await stat(file); return file; } catch { return null; }
}

createServer(async (req, res) => {
  let file = PRIVATE.test(decodeURIComponent(req.url.split('?')[0])) ? null : await resolve(req.url);
  let status = 200;
  if (!file) {
    // directory without trailing slash -> redirect like static hosts do
    if (!extname(req.url.split('?')[0]) && !PRIVATE.test(req.url.split('?')[0]) && await resolve(req.url.split('?')[0] + '/')) { res.writeHead(301, { Location: req.url.split('?')[0] + '/' }); return res.end(); }
    file = join(ROOT, '404.html'); status = 404;
  }
  const ext = extname(file);
  let body = await readFile(file);
  const headers = {
    'Content-Type': TYPES[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'public, max-age=0, must-revalidate' : /.(woff2|js)$/.test(ext) ? 'public, max-age=31536000, immutable' : 'public, max-age=2592000',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Accept-Encoding',
  };
  const ae = req.headers['accept-encoding'] || '';
  if (COMPRESSIBLE.has(ext)) {
    if (/\bbr\b/.test(ae)) { body = brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } }); headers['Content-Encoding'] = 'br'; }
    else if (/\bgzip\b/.test(ae)) { body = gzipSync(body, { level: 9 }); headers['Content-Encoding'] = 'gzip'; }
  }
  headers['Content-Length'] = body.length;
  res.writeHead(status, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
}).listen(PORT, () => console.log(`serving the site at http://localhost:${PORT}`));
