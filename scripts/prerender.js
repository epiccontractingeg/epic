/* eslint-disable no-console */
// Prerender every page of the built site to static HTML and write sitemap.xml.
//
// Why: the site is a React single-page app. Google can run JavaScript (slowly),
// but most AI crawlers (ChatGPT, Claude, Perplexity) and Meta's link preview bot
// do not. Prerendering gives every URL real HTML with its own title, description,
// Open Graph tags, JSON-LD and page text.
//
// Runs after `react-scripts build`. Needs Chrome/Chromium: set CHROME_PATH if it
// is not in a standard location.

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const SITE = 'https://epic-egypt.com';
const BUILD = path.resolve(__dirname, '..', 'build');
const PORT = 45678;
const ORIGIN = `http://localhost:${PORT}`;

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google\\Chrome\\Application\\chrome.exe'),
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

const shell = fs.readFileSync(path.join(BUILD, 'index.html'), 'utf8');

function serve() {
  return http
    .createServer((req, res) => {
      const urlPath = decodeURIComponent(req.url.split('?')[0]);
      const file = path.join(BUILD, urlPath);
      if (path.extname(urlPath) && file.startsWith(BUILD) && fs.existsSync(file) && fs.statSync(file).isFile()) {
        res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
        fs.createReadStream(file).pipe(res);
        return;
      }
      // Every route gets the original app shell while crawling.
      res.writeHead(200, { 'Content-Type': MIME['.html'] });
      res.end(shell);
    })
    .listen(PORT);
}

const normalize = (href) => {
  try {
    const u = new URL(href, ORIGIN);
    if (u.origin !== ORIGIN) return null;
    if (path.extname(u.pathname)) return null;
    let p = u.pathname.replace(/\/+$/, '') || '/';
    return p;
  } catch {
    return null;
  }
};

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = () => {
        y += 400;
        window.scrollTo(0, y);
        if (y < document.body.scrollHeight) setTimeout(step, 60);
        else resolve();
      };
      step();
    });
    window.scrollTo(0, 0);
  });
}

(async () => {
  const executablePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
  if (!executablePath) {
    console.error('prerender: Chrome/Edge not found. Set CHROME_PATH.');
    process.exit(1);
  }

  const server = serve();
  const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 900 });
  // Don't wait on map tiles while rendering.
  await page.setRequestInterception(true);
  page.on('request', (r) => (/tile\.openstreetmap\.org/.test(r.url()) ? r.abort() : r.continue()));

  const queue = ['/'];
  const seen = new Set(queue);
  const results = [];

  while (queue.length) {
    const route = queue.shift();
    try {
      await page.goto(ORIGIN + route, { waitUntil: 'networkidle2', timeout: 60000 });
    } catch (e) {
      console.warn(`prerender: slow load on ${route}: ${e.message}`);
    }
    // Pages that redirect (catch-all) are not real pages.
    const finalRoute = normalize(page.url());
    if (finalRoute !== route) {
      console.log(`skip ${route} -> ${finalRoute}`);
      continue;
    }
    await autoScroll(page);
    await new Promise((r) => setTimeout(r, 1200));

    const data = await page.evaluate(() => ({
      links: Array.from(document.querySelectorAll('a[href]')).map((a) => a.getAttribute('href')),
      title: document.title,
      description: (document.querySelector('meta[name="description"]') || {}).content || '',
      images: Array.from(document.querySelectorAll('main img'))
        .map((i) => i.currentSrc || i.src)
        .filter((s) => /\/photos\//.test(s)),
      html: '<!DOCTYPE html>\n' + document.documentElement.outerHTML,
    }));

    for (const href of data.links) {
      const n = normalize(href);
      if (n && !seen.has(n)) {
        seen.add(n);
        queue.push(n);
      }
    }

    const outDir = route === '/' ? BUILD : path.join(BUILD, ...route.split('/').filter(Boolean));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), data.html.replace(new RegExp(ORIGIN, 'g'), SITE));
    results.push({ route, title: data.title, description: data.description, images: [...new Set(data.images)].map((src) => src.replace(ORIGIN, SITE)) });
    console.log(`ok   ${route}  —  ${data.title}`);
  }

  await browser.close();
  server.close();

  // Unknown URLs on GitHub Pages fall back to the app shell.
  fs.writeFileSync(path.join(BUILD, '404.html'), shell);

  // sitemap.xml (with project photos for Google Images)
  const today = new Date().toISOString().slice(0, 10);
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const priority = (r) => (r === '/' ? '1.0' : r.split('/').length === 2 ? '0.9' : r.startsWith('/services/') ? '0.8' : '0.6');
  const urls = results
    .map(
      (r) =>
        `  <url>\n    <loc>${SITE}${r.route === '/' ? '/' : r.route + '/'}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority(r.route)}</priority>\n` +
        (r.route.startsWith('/projects/')
          ? r.images.slice(0, 20).map((src) => `    <image:image><image:loc>${esc(src)}</image:loc></image:image>\n`).join('')
          : '') +
        '  </url>'
    )
    .join('\n');
  fs.writeFileSync(
    path.join(BUILD, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`
  );

  // Sanity checks: every page needs a unique title and a description.
  const titles = new Map();
  let problems = 0;
  for (const r of results) {
    if (!r.description) {
      console.warn(`WARN no description: ${r.route}`);
      problems++;
    }
    if (titles.has(r.title)) {
      console.warn(`WARN duplicate title: ${r.route} and ${titles.get(r.title)}`);
      problems++;
    }
    titles.set(r.title, r.route);
  }
  console.log(`\nprerendered ${results.length} pages, sitemap.xml written, ${problems} warnings`);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
