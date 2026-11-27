/*
 * Post-build pre-rendering for SEO.
 * Writes one static HTML file per extra route (e.g. dist/about.html) from dist/index.html,
 * with that page's own <title>, description, canonical, social tags and a readable summary
 * inside #root — so crawlers and link previews get the right page without running JavaScript.
 * Vercel's "cleanUrls" serves dist/about.html at /about. React replaces #root on load.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SITE_URL, PAGES } from '../src/lib/site.js';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/* Readable page summaries (keep truthful and in sync with the real page) */
const BODIES = {
  '/about': `
      <main style="max-width:860px;margin:0 auto;padding:96px 24px;font-family:system-ui,sans-serif;color:#0f172a;line-height:1.7">
        <h1>About Akash M — Full Stack Developer from Nagercoil, Tamil Nadu</h1>
        <p>
          I'm Akash M (Akash Murugan), a software developer from Nagercoil, Tamil Nadu, who loves turning ideas into
          fast, thoughtful web products. I work across the stack — React on the front, FastAPI and PostgreSQL behind it.
        </p>
        <h2>Qualifications</h2>
        <ul>
          <li>Python Full Stack Development — Pyspider Software Training Institute, Bangalore (2023 – 2024)</li>
          <li>Master of Science in Computer Science — Rathinam College of Arts and Science, Coimbatore (2021 – 2023)</li>
          <li>Bachelor of Science in Computer Science — Bishop Heber College, Tiruchirappalli (2018 – 2021)</li>
        </ul>
        <h2>Quick facts</h2>
        <ul>
          <li>Based in Nagercoil, Kanyakumari district, Tamil Nadu</li>
          <li>1+ year of professional experience</li>
          <li>Languages: English and Tamil</li>
        </ul>
        <p><a href="/">Home</a> · <a href="https://github.com/Akashmurugaan">GitHub</a> · <a href="https://www.linkedin.com/in/akashmurugan-dev/">LinkedIn</a></p>
      </main>
    `,
};

function render(path) {
  const page = PAGES[path];
  const url = `${SITE_URL}${path}`;
  let html = template;
  const swap = (re, value) => {
    if (!re.test(html)) throw new Error(`prerender: pattern not found for ${path}: ${re}`);
    html = html.replace(re, value);
  };

  swap(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`);
  swap(/(<meta name="description" content=")[^"]*(")/, `$1${esc(page.description)}$2`);
  swap(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  swap(/(<meta property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`);
  swap(/(<meta property="og:title"\s+content=")[^"]*(")/, `$1${esc(page.title)}$2`);
  swap(/(<meta property="og:description"\s+content=")[^"]*(")/, `$1${esc(page.description)}$2`);
  swap(/(<meta name="twitter:title"\s+content=")[^"]*(")/, `$1${esc(page.title)}$2`);
  swap(/(<meta name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(page.description)}$2`);
  swap(/<div id="root">[\s\S]*?<\/main>\s*<\/div>/, `<div id="root">${BODIES[path]}</div>`);
  return html;
}

for (const path of Object.keys(PAGES).filter(p => p !== '/')) {
  const file = join(dist, `${path.slice(1)}.html`);
  writeFileSync(file, render(path));
  console.log(`prerendered ${path} -> dist/${path.slice(1)}.html`);
}
