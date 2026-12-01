import { SITE, CATEGORIES } from './config.mjs';
import { esc, attr } from './lib.mjs';

export function jsonLd(obj) { return `<script type="application/ld+json">${JSON.stringify(obj)}</script>`; }

export function head({ title, description, path: urlPath = '/', ogImage, jsonLds = [], noindex = false, extra = '' }) {
  const canonical = SITE.url + urlPath;
  const img = ogImage || SITE.url + '/og-image.png';
  const full = title.includes(SITE.name) ? title : `${title} — ${SITE.name}`;
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
<title>${esc(full)}</title>
<meta name="description" content="${attr(description)}">
<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'}">
<meta name="author" content="${SITE.name}">
<meta name="theme-color" content="${SITE.themeColor}">
<link rel="canonical" href="${canonical}">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" hreflang="x-default" href="${canonical}">
<link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${attr(full)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:image" content="${img}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(full)}">
<meta name="twitter:description" content="${attr(description)}">
<meta name="twitter:image" content="${img}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/base.__V__.css">
<link rel="stylesheet" href="/assets/css/extra.__V__.css">
${jsonLds.map(jsonLd).join('\n')}
${extra}`;
}

function toolIcon(t) {
  return `<span class="ndi" style="background:linear-gradient(135deg,${t.tint.from},${t.tint.to})">${t.icon}</span>`;
}

export function header(tools) {
  const byCat = {};
  for (const t of tools) (byCat[t.cat] ||= []).push(t);
  const megaCols = CATEGORIES.map((c) => `<div class="ndrop-col">
    <div class="ndrop-head">${esc(c.label)}</div>
    ${(byCat[c.id] || []).map((t) => `<a href="/${t.slug}" role="menuitem">${toolIcon(t)}${esc(t.name)}</a>`).join('\n    ')}
  </div>`).join('\n  ');

  const mobileSections = CATEGORIES.map((c) => `<div class="mm-section">
    <div class="mm-head">${esc(c.label)} PDF</div>
    ${(byCat[c.id] || []).map((t) => `<a href="/${t.slug}" onclick="cm()">${t.icon} ${esc(t.name)}</a>`).join('\n    ')}
  </div>`).join('\n  ');

  return `<a href="#main" class="skip">Skip to content</a>
<nav id="nav" role="navigation" aria-label="Main navigation">
  <div class="ni">
    <a class="logo" href="/" aria-label="${SITE.name} Home">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" style="flex-shrink:0"><rect width="28" height="28" rx="7" fill="#E8234A"/><path d="M8 7h8l5 5v9a1 1 0 01-1 1H8a1 1 0 01-1-1V8a1 1 0 011-1z" fill="white" opacity=".9"/><path d="M16 7l5 5h-4a1 1 0 01-1-1V7z" fill="white" opacity=".6"/><path d="M10 14h8M10 17h5" stroke="#E8234A" stroke-width="1.5" stroke-linecap="round"/></svg>
      FAST<span>PDF</span>
    </a>
    <ul class="nl" role="list">
      <li class="ndrop">
        <a href="/tools" class="ndrop-trigger">PDF Tools <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style="vertical-align:middle;margin-left:2px"><path d="M2 4l3 3 3-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="ndrop-menu" role="menu">
          ${megaCols}
        </div>
      </li>
      <li><a href="/tools">All Tools</a></li>
      <li><a href="/#features">Features</a></li>
      <li><a href="/blog">Blog</a></li>
      <li><a href="/about">About</a></li>
    </ul>
    <div class="na">
      <a href="/tools" class="btn-nc">Start Free</a>
      <button class="ham" id="ham" aria-label="Toggle menu" aria-expanded="false" aria-controls="mm"><span></span><span></span><span></span></button>
    </div>
  </div>
</nav>
<nav id="mm" role="navigation" aria-label="Mobile navigation">
  ${mobileSections}
  <div class="md"></div>
  <a href="/tools" onclick="cm()">🧰 All Tools</a>
  <a href="/#features" onclick="cm()">⚡ Features</a>
  <a href="/blog" onclick="cm()">📰 Blog</a>
  <a href="/about" onclick="cm()">ℹ️ About</a>
</nav>`;
}

export function footer(tools) {
  const byCat = {};
  for (const t of tools) (byCat[t.cat] ||= []).push(t);
  const cols = CATEGORIES.map((c) => `<div class="fcol">
    <h5 class="fh">${esc(c.label)}</h5>
    ${(byCat[c.id] || []).slice(0, 6).map((t) => `<a href="/${t.slug}">${esc(t.name)}</a>`).join('\n    ')}
  </div>`).join('\n  ');
  return `<footer>
  <div class="fwrap">
    <div class="ftop">
      <div class="fbrand">
        <div class="flogo">${SITE.name}</div>
        <p class="fab">Free PDF tools that run entirely in your browser. Your files are never uploaded to a server — everything happens on your own device.</p>
      </div>
      ${cols}
    </div>
    <div class="fbot">
      <div class="fcopy">&copy; ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</div>
      <div class="fseo">
        <a href="/about">About</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/contact">Contact</a><a href="/sitemap.xml">Sitemap</a>
      </div>
    </div>
  </div>
</footer>
<div id="toast" role="status" aria-live="polite"></div>
<button id="btt" aria-label="Back to top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>
<script src="/assets/js/site.__V__.js" type="module"></script>`;
}

export function breadcrumbs(items) {
  const ld = jsonLd({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE.url + it.url })),
  });
  return `<nav class="crumbs" aria-label="Breadcrumb"><div class="wrap"><ol>
    ${items.map((it, i) => i === items.length - 1
    ? `<li aria-current="page">${esc(it.name)}</li>`
    : `<li><a href="${it.url}">${esc(it.name)}</a></li><li class="sep">›</li>`).join('\n    ')}
  </ol></div></nav>${ld}`;
}

export function toolCard(t) {
  return `<div class="tc" role="listitem" data-cat="${t.cat}">
    <a href="/${t.slug}" style="text-decoration:none;color:inherit;display:contents">
      <div class="tiw" style="background:linear-gradient(135deg,${t.tint.from},${t.tint.to})">${t.icon}</div>
      <div class="tn">${esc(t.name)}</div>
      <div class="td">${esc(t.short)}</div>
      <div class="tct">Use Tool <svg viewBox="0 0 12 12" fill="none"><path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    </a>
  </div>`;
}

export function page({ headHtml, bodyClass = '', bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${headHtml}
</head>
<body class="${bodyClass}">
${bodyHtml}
</body>
</html>`;
}
