// Production web server: server-side rendering, SEO files, redirects and security headers.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import compression from 'compression';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { render } from '../dist/server/entry-server.js';

const root = path.resolve(import.meta.dirname, '../dist/public');
const template = await readFile(path.join(root, 'index.html'), 'utf8');
const API = process.env.INTERNAL_API_URL ?? 'http://127.0.0.1:8080';
const PORT = Number(process.env.PORT ?? 3000);
const SITE = 'https://beaverdatagroup.fr';

async function api(p) {
  const res = await fetch(API + p, { signal: AbortSignal.timeout(8000) });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${p}: ${res.status}`);
  return res.json();
}

const app = express();
app.disable('x-powered-by');

// Sonde du conteneur : ne dépend ni de l'API ni de la base.
app.get('/healthz', (_req, res) => res.type('text/plain').send('ok'));

app.use((req, res, next) => {
  const host = req.headers['x-forwarded-host']?.toString().split(',')[0] ?? req.headers.host ?? '';
  if (host.startsWith('www.')) return res.redirect(301, `https://${host.slice(4)}${req.originalUrl}`);
  if (req.headers['x-forwarded-proto']?.toString().split(',')[0] === 'http') return res.redirect(301, `https://${host}${req.originalUrl}`);
  res.set({
    'Strict-Transport-Security': 'max-age=31536000',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'X-Frame-Options': 'SAMEORIGIN',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
    ].join('; '),
  });
  // Only the canonical domain may be indexed (keeps preview domains out of search engines).
  if (host.split(':')[0] !== 'beaverdatagroup.fr') res.set('X-Robots-Tag', 'noindex, nofollow');
  next();
});

// L'API n'est pas exposée : seul ce serveur la joint, sur le réseau Docker interne.
app.use(createProxyMiddleware({
  target: API, pathFilter: '/api', xfwd: true, proxyTimeout: 30_000,
  on: {
    error: (err, _req, res) => {
      console.error(JSON.stringify({ level: 'error', msg: 'api_proxy', error: err.code ?? err.message }));
      if ('writeHead' in res && !res.headersSent) res.writeHead(502, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Service momentanément indisponible' }));
    },
  },
}));
app.use(compression());

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /connexion\nDisallow: /mot-de-passe-oublie\nDisallow: /reinitialisation\n\nSitemap: ${SITE}/sitemap.xml\n`);
});

const PREFIX = { offer: '/offres/', technology: '/technologies/', sector: '/secteurs/', usecase: '/cas-usage/', article: '/insights/', innovation: '/innovation/', page: '/' };
const STATIC = ['/', '/offres', '/technologies', '/secteurs', '/cas-usage', '/innovation', '/insights', '/diagnostic-data-ia', '/contact'];

app.get('/sitemap.xml', async (_req, res, next) => {
  try {
    const items = await api('/api/content');
    const urls = [
      ...STATIC.map((p) => ({ loc: SITE + p })),
      ...items.filter((i) => PREFIX[i.type]).map((i) => ({ loc: SITE + PREFIX[i.type] + i.slug, lastmod: i.updatedAt.slice(0, 10) })),
    ];
    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `<url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
        .join('\n')}\n</urlset>\n`,
    );
  } catch (err) { next(err); }
});

app.get('/llms.txt', async (_req, res, next) => {
  try {
    const items = await api('/api/content');
    const list = (type) => items.filter((i) => i.type === type).map((i) => `- [${i.title}](${SITE}${PREFIX[type]}${i.slug}): ${i.summary}`).join('\n');
    res.type('text/plain').send(
      `# Beaver Data Group\n\n> Cabinet de conseil et d'ingénierie Data & IA fondé en 2024 par Reda Boutaa. France et Maroc.\n\n## Offres\n${list('offer')}\n\n## Technologies\n${list('technology')}\n\n## Insights\n${list('article')}\n\n## Cas d'usage (exemples)\n${list('usecase')}\n`,
    );
  } catch (err) { next(err); }
});

app.use('/assets', express.static(path.join(root, 'assets'), { immutable: true, maxAge: '1y', fallthrough: false }));
app.use(express.static(root, { index: false, maxAge: '7d' }));

app.get('/sign-in', (_req, res) => res.redirect(301, '/connexion'));

app.get('/{*splat}', async (req, res) => {
  if (req.path.length > 1 && req.path.endsWith('/')) return res.redirect(301, req.path.replace(/\/+$/, '') + req.originalUrl.slice(req.path.length));
  const inject = (head, html, state) =>
    template
      .replace(/<!--app-head-start-->[\s\S]*<!--app-head-end-->/, () => head)
      .replace('<!--app-html-->', () => html)
      .replace('<!--app-state-->', () => state);
  try {
    const page = await render(req.path, api);
    res.status(page.status).set('Cache-Control', 'no-cache').type('html').send(inject(page.head, page.html, page.state));
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', msg: 'ssr_failed', path: req.path, error: String(err?.message ?? err) }));
    // Rendu côté navigateur en secours ; 503 pour qu'aucun moteur n'indexe une page vide.
    res.status(503).set({ 'Retry-After': '60', 'Cache-Control': 'no-store' }).type('html').send(inject('<title>Beaver Data Group</title>', '', ''));
  }
});

app.use((err, _req, res, _next) => {
  console.error(JSON.stringify({ level: 'error', msg: 'request_failed', error: String(err?.message ?? err) }));
  res.status(err.status === 404 ? 404 : 500).type('text/plain').send(err.status === 404 ? 'Introuvable' : 'Erreur interne du serveur');
});

const server = app.listen(PORT, '0.0.0.0', () => console.log(JSON.stringify({ level: 'info', msg: 'web_listening', port: PORT })));

process.once('SIGTERM', () => {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 8000).unref();
});
