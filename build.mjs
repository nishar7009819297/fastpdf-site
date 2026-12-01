#!/usr/bin/env node
// Builds the static site into dist/. Run: node scripts/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import sharp from 'sharp';
import * as marked from 'marked';

import { SITE, CATEGORIES } from './config.mjs';
import { esc, readJSON, readText, ensureDir, writeFile, hashOf, parseFrontmatter, walk, fmtBytes } from './lib.mjs';
import * as Pages from './pages.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const CONTENT = path.join(ROOT, 'content');
const DIST = path.join(ROOT, 'dist');

const t0 = Date.now();
console.log(`\nBuilding ${SITE.name} → ${DIST}\n`);

// ---------- clean dist ----------
fs.rmSync(DIST, { recursive: true, force: true });
ensureDir(DIST);

// ---------- global cache-busting version ----------
const GLOBAL_V = hashOf(String(Date.now()) + Math.random());
console.log('Build version:', GLOBAL_V);

// ---------- load content ----------
const toolsRaw = readJSON(path.join(CONTENT, 'tools.json'));
const tools = toolsRaw.map((t) => ({ ...t })); // stable order = nav/footer order
const toolsBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));
const contentBySlug = {};
for (const t of tools) {
  const p = path.join(CONTENT, 'tools', `${t.slug}.json`);
  contentBySlug[t.slug] = readJSON(p);
}

const blogDir = path.join(CONTENT, 'blog');
const posts = fs.existsSync(blogDir)
  ? fs.readdirSync(blogDir).filter((f) => f.endsWith('.md')).map((f) => {
    const raw = readText(path.join(blogDir, f));
    const { data, body } = parseFrontmatter(raw);
    return { slug: f.replace(/\.md$/, ''), data, body: body.trim() };
  }).sort((a, b) => (a.data.date < b.data.date ? 1 : -1))
  : [];

console.log(`Loaded ${tools.length} tools, ${posts.length} blog posts.`);

// ---------- CSS ----------
function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}
function writeCss(name) {
  const srcPath = path.join(SRC, 'css', `${name}.css`);
  const css = minifyCss(readText(srcPath));
  const outName = `${name}.${GLOBAL_V}.css`;
  writeFile(path.join(DIST, 'assets', 'css', outName), css);
  return outName;
}
const cssFiles = { base: writeCss('base'), extra: writeCss('extra') };
console.log('CSS built:', Object.values(cssFiles).join(', '));

// ---------- JS ----------
async function minifyJs(code) {
  try {
    const res = await esbuild.transform(code.replaceAll('__V__', GLOBAL_V), { minify: true, loader: 'js', format: 'esm', target: 'es2020' });
    return res.code;
  } catch (e) {
    console.warn('  (minify failed for a file, writing un-minified)', e.message);
    return code.replaceAll('__V__', GLOBAL_V);
  }
}
async function writeJsVersioned(name) {
  // for files whose own FILENAME is hashed (site.js)
  const code = await minifyJs(readText(path.join(SRC, 'js', `${name}.js`)));
  const outName = `${name}.${GLOBAL_V}.js`;
  writeFile(path.join(DIST, 'assets', 'js', outName), code);
  return outName;
}
async function writeJsStable(relPath) {
  // for files kept at a stable path, versioned only via internal ?v=__V__
  const code = await minifyJs(readText(path.join(SRC, 'js', relPath)));
  writeFile(path.join(DIST, 'assets', 'js', relPath), code);
}

const jsFiles = {};
jsFiles.site = await writeJsVersioned('site');
await writeJsStable('common.js');
await writeJsStable('app.js');
await writeJsStable('contact.js');
for (const f of fs.readdirSync(path.join(SRC, 'js', 'lib'))) await writeJsStable(path.join('lib', f));
for (const f of fs.readdirSync(path.join(SRC, 'js', 'tools'))) await writeJsStable(path.join('tools', f));
console.log('JS built: site (hashed filename) + common/app/contact/lib/tools (stable filenames, versioned via ?v=).');

// ---------- vendor (copied as-is, never minified/renamed) ----------
fs.cpSync(path.join(SRC, 'vendor'), path.join(DIST, 'assets', 'vendor'), { recursive: true });
console.log('Vendor libraries copied.');

// ---------- apply the version hash to generated HTML ----------
function finalize(html) { return html.replaceAll('__V__', GLOBAL_V); }
function write(relPath, html) { writeFile(path.join(DIST, relPath), finalize(html)); }

// ---------- pages ----------
write('index.html', Pages.homePage(tools, marked));
write('tools/index.html', Pages.toolsIndexPage(tools));

for (const t of tools) {
  const content = contentBySlug[t.slug];
  const related = (content.related || []).map((s) => toolsBySlug[s]).filter(Boolean).slice(0, 4);
  write(`${t.slug}/index.html`, Pages.toolPage(t, content, tools, related, marked));
}

write('blog/index.html', Pages.blogIndexPage(posts, tools));
for (const post of posts) write(`blog/${post.slug}/index.html`, Pages.blogPostPage(post, tools, marked, posts));

write('about/index.html', Pages.aboutPage(tools));
write('privacy/index.html', Pages.privacyPage(tools));
write('terms/index.html', Pages.termsPage(tools));
write('contact/index.html', Pages.contactPage(tools));
write('404.html', Pages.notFoundPage(tools));

console.log(`Generated ${2 + tools.length + 1 + posts.length + 5} HTML pages.`);

// ---------- robots.txt / sitemap.xml / manifest ----------
const allPaths = ['/', '/tools', '/blog', '/about', '/privacy', '/terms', '/contact',
  ...tools.map((t) => `/${t.slug}`), ...posts.map((p) => `/blog/${p.slug}`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths.map((p) => `  <url><loc>${SITE.url}${p}</loc></url>`).join('\n')}
</urlset>`;
writeFile(path.join(DIST, 'sitemap.xml'), sitemap);
writeFile(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
writeFile(path.join(DIST, 'site.webmanifest'), JSON.stringify({
  name: SITE.name, short_name: SITE.name, start_url: '/', display: 'standalone',
  background_color: '#ffffff', theme_color: SITE.themeColor,
  icons: [{ src: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }, { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
}, null, 2));

// ---------- generated brand images (logo mark, favicons, OG image) ----------
const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><rect width="28" height="28" rx="7" fill="#E8234A"/><path d="M8 7h8l5 5v9a1 1 0 01-1 1H8a1 1 0 01-1-1V8a1 1 0 011-1z" fill="white" opacity=".9"/><path d="M16 7l5 5h-4a1 1 0 01-1-1V7z" fill="white" opacity=".6"/><path d="M10 14h8M10 17h5" stroke="#E8234A" stroke-width="1.5" stroke-linecap="round"/></svg>`;
const markBuf = Buffer.from(markSvg);
await sharp(markBuf).resize(16, 16).png().toFile(path.join(DIST, 'favicon-16x16.png'));
await sharp(markBuf).resize(32, 32).png().toFile(path.join(DIST, 'favicon-32x32.png'));
await sharp(markBuf).resize(180, 180).png().toFile(path.join(DIST, 'apple-touch-icon.png'));

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="60"><rect width="200" height="60" fill="white"/><g transform="translate(6,16)">${markSvg.replace('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28">', '<g>').replace('</svg>', '</g>')}</g><text x="42" y="38" font-family="Arial,sans-serif" font-size="24" font-weight="800" fill="#17171c">FAST<tspan fill="#E8234A">PDF</tspan></text></svg>`;
await sharp(Buffer.from(logoSvg)).png().toFile(path.join(DIST, 'logo.png'));

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8234A"/><stop offset="1" stop-color="#ff6b89"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><text x="80" y="300" font-family="Arial,sans-serif" font-size="78" font-weight="800" fill="white">${esc(SITE.name)}</text><text x="80" y="370" font-family="Arial,sans-serif" font-size="36" fill="white" opacity="0.92">${esc(SITE.tagline)}</text><text x="80" y="430" font-family="Arial,sans-serif" font-size="28" fill="white" opacity="0.8">20 tools · Nothing ever uploaded</text></svg>`;
await sharp(Buffer.from(ogSvg)).png().toFile(path.join(DIST, 'og-image.png'));
console.log('Brand images generated (favicons, logo, OG image).');

// ---------- summary ----------
const files = walk(DIST);
const totalSize = files.reduce((n, f) => n + fs.statSync(f).size, 0);
console.log(`\nDone in ${((Date.now() - t0) / 1000).toFixed(1)}s — ${files.length} files, ${fmtBytes(totalSize)} total.\n`);
