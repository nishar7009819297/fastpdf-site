import { SITE, CATEGORIES } from './config.mjs';
import { esc, attr, fmtDate, isoDate } from './lib.mjs';
import { head, header, footer, breadcrumbs, toolCard, page, jsonLd } from './layout.mjs';

const wrap = (inner) => `<div class="wrap">${inner}</div>`;

/* ---------------- HOME ---------------- */
export function homePage(tools, marked) {
  const byCat = {};
  for (const t of tools) (byCat[t.cat] ||= []).push(t);
  const grid = CATEGORIES.map((c) => `<div class="tc-group-label" data-cat="${c.id}">${c.icon} ${esc(c.label)}</div>
    ${(byCat[c.id] || []).map(toolCard).join('\n    ')}`).join('\n  ');

  const features = [
    { icon: '🔒', title: 'Nothing is uploaded', text: 'Every tool runs with JavaScript in your own browser tab. Your files never touch a server.' },
    { icon: '⚡', title: 'Fast, no queue', text: "There's no upload or download wait — processing happens on your device at your device's speed." },
    { icon: '🆓', title: 'Free, no watermark', text: 'No sign-up, no trial limits, no watermark stamped on your output.' },
    { icon: '🌐', title: 'Works on any device', text: 'Any modern browser on desktop, laptop, tablet or phone — no app to install.' },
    { icon: '📄', title: '20 real PDF tools', text: 'Merge, split, compress, convert, sign, redact and more — each one actually does the work, not a demo.' },
    { icon: '🧩', title: 'Open about limitations', text: "Every tool page tells you plainly what it can't do, so you're not guessing." },
  ];
  const faqs = [
    { q: 'Is FASTPDF really free?', a: 'Yes. Every tool on this site is free to use, with no sign-up, no usage cap, and no watermark on your files.' },
    { q: 'Do you store or see my files?', a: "No. All processing happens locally in your browser using JavaScript — your files are never sent to a server, so we never see them. The only exception is OCR, which downloads its recognition engine from a CDN the first time you use it (that download contains no part of your file)." },
    { q: 'Do I need to install anything?', a: 'No. Everything runs in your web browser. There is nothing to install and nothing to sign up for.' },
    { q: 'Will converted files look exactly like the original?', a: "Usually very close, but not guaranteed pixel-perfect — conversions like PDF to Word or Word to PDF rebuild the layout rather than taking a screenshot, so complex multi-column designs can shift slightly. Each tool page lists its specific limitations." },
    { q: 'What happens to very large files?', a: "Because processing happens on your own device, very large files (hundreds of pages or a few hundred MB) can be slower on an older computer or phone — there's no server doing the heavy lifting for you." },
  ];

  const bodyHtml = `${header(tools)}
<main id="main">
<section id="hero" role="banner">
  <div class="hbadge"><span class="dot"></span>20 free PDF tools, zero uploads</div>
  <h1>Free Online PDF Tools That Run <em>In Your Browser</em></h1>
  <p class="hsub">Merge, split, compress, convert, sign and edit PDFs — completely free, with no sign-up. Every tool processes your file locally on your own device; nothing is ever uploaded to a server.</p>
  <div class="hbtns">
    <a class="bth p" href="/tools">🚀 Browse All Tools</a>
    <a class="bth s" href="#features">See How It Works</a>
  </div>
  <div class="htrust">
    <span>🔒 Your files never leave your device</span>
    <span class="tsep">·</span>
    <span>No sign-up, no watermark</span>
    <span class="tsep">·</span>
    <span>20 tools, 100% free</span>
  </div>
</section>

<div id="stats" role="region" aria-label="Facts">
  <div class="si"><div class="sn">20</div><div class="sl">Free PDF Tools</div></div>
  <div class="si"><div class="sn">$0</div><div class="sl">Cost, No Sign-Up</div></div>
  <div class="si"><div class="sn">0</div><div class="sl">Files Ever Uploaded</div></div>
</div>

<section id="tsec" aria-label="PDF Tools">
  ${wrap(`
  <div class="eye">Complete PDF Toolkit</div>
  <h2 class="sh">Every PDF Tool You'll Need</h2>
  <p class="ss">20 browser-based tools — no watermark, no account, no file ever leaves your device.</p>
  <div class="ts-bar">
    <div class="srch">
      <svg class="si2" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="6.5" cy="6.5" r="4.5" stroke="#9ca3af" stroke-width="1.5"/><path d="M10 10l3 3" stroke="#9ca3af" stroke-width="1.5" stroke-linecap="round"/></svg>
      <input type="search" id="tsearch" placeholder="Search tools — e.g. compress, merge, sign…" aria-label="Search tools" autocomplete="off">
    </div>
    <div class="ttabs" role="tablist">
      <button class="tb a" data-f="all" role="tab" aria-selected="true">All Tools</button>
      ${CATEGORIES.map((c) => `<button class="tb" data-f="${c.id}" role="tab" aria-selected="false">${esc(c.label)}</button>`).join('\n      ')}
    </div>
  </div>
  <div class="tg" id="tg" role="list">
  ${grid}
  </div>`)}
</section>

<section id="features" class="sec bg2">
  ${wrap(`
  <div class="eye">Why FASTPDF</div>
  <h2 class="sh">Built Around One Idea: Your Files Stay Yours</h2>
  <p class="ss">Most "free" PDF tools upload your file to a server somewhere. These don't.</p>
  <div class="fg">
  ${features.map((f) => `<div class="fc"><div class="fci">${f.icon}</div><div class="fct">${esc(f.title)}</div><div class="fcd">${esc(f.text)}</div></div>`).join('\n  ')}
  </div>`)}
</section>

<section id="how" class="sec">
  ${wrap(`
  <div class="eye">How It Works</div>
  <h2 class="sh">Three Steps, No Account Needed</h2>
  <div class="hg">
    <div class="hc"><div class="hn">1</div><h4>Open a tool</h4><p>Pick the PDF tool you need from the 20 above — each has its own page and works the same way.</p></div>
    <div class="hc"><div class="hn">2</div><h4>Choose your file</h4><p>Drag and drop a file or pick one from your device. It loads straight into your browser tab.</p></div>
    <div class="hc"><div class="hn">3</div><h4>Download the result</h4><p>Processing runs instantly on your device. Download the finished file — nothing was ever uploaded.</p></div>
  </div>`)}
</section>

<section id="faq" class="sec bg2">
  ${wrap(`
  <div class="eye">FAQ</div>
  <h2 class="sh">Common Questions</h2>
  <div class="fqw">
  ${faqs.map((f, i) => `<details class="fqi"${i === 0 ? ' open' : ''}><summary class="fqq">${esc(f.q)}<span class="fqc">⌄</span></summary><div class="fqa"><p>${esc(f.a)}</p></div></details>`).join('\n  ')}
  </div>`)}
</section>

<section id="cta">
  <h2>Ready to Fix Your PDF?</h2>
  <p>20 free tools. No sign-up. Nothing ever leaves your browser.</p>
  <a class="cbtn" href="/tools">Browse All Tools →</a>
  <div class="cnote">Free forever for every tool on this site.</div>
</section>
</main>
${footer(tools)}`;

  const jsonLds = [
    { '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url, logo: { '@type': 'ImageObject', url: SITE.url + '/logo.png', width: 200, height: 60 }, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: SITE.email } },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url, potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: SITE.url + '/tools?q={search_term_string}' }, 'query-input': 'required name=search_term_string' } },
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: SITE.name, applicationCategory: 'Productivity', operatingSystem: 'Any (runs in a web browser)', url: SITE.url, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, description: SITE.description, featureList: tools.map((t) => t.name) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  const headHtml = head({ title: `${SITE.tagline} — ${SITE.name}`, description: SITE.description, path: '/', jsonLds });
  return page({ headHtml, bodyHtml });
}

/* ---------------- TOOLS INDEX ---------------- */
export function toolsIndexPage(tools) {
  const byCat = {};
  for (const t of tools) (byCat[t.cat] ||= []).push(t);
  const grid = CATEGORIES.map((c) => `<div class="tc-group-label" data-cat="${c.id}">${c.icon} ${esc(c.label)}</div>
    ${(byCat[c.id] || []).map(toolCard).join('\n    ')}`).join('\n  ');
  const bodyHtml = `${header(tools)}
<main id="main">
${breadcrumbs([{ name: 'Home', url: '/' }, { name: 'All Tools', url: '/tools' }])}
<section class="sec">
  ${wrap(`
  <div class="eye">Complete Toolkit</div>
  <h1 class="sh">All 20 Free PDF Tools</h1>
  <p class="ss">Every tool runs locally in your browser — no upload, no sign-up, no watermark.</p>
  <div class="ts-bar">
    <div class="srch">
      <svg class="si2" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="6.5" cy="6.5" r="4.5" stroke="#9ca3af" stroke-width="1.5"/><path d="M10 10l3 3" stroke="#9ca3af" stroke-width="1.5" stroke-linecap="round"/></svg>
      <input type="search" id="tsearch" placeholder="Search tools…" aria-label="Search tools" autocomplete="off">
    </div>
    <div class="ttabs" role="tablist">
      <button class="tb a" data-f="all" role="tab" aria-selected="true">All Tools</button>
      ${CATEGORIES.map((c) => `<button class="tb" data-f="${c.id}" role="tab" aria-selected="false">${esc(c.label)}</button>`).join('\n      ')}
    </div>
  </div>
  <div class="tg" id="tg" role="list">
  ${grid}
  </div>`)}
</section>
</main>
${footer(tools)}`;
  const jsonLds = [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/${t.slug}`, name: t.name })) }];
  const headHtml = head({ title: 'All Free PDF Tools', description: 'Browse all 20 free, browser-based PDF tools: merge, split, compress, convert, sign, protect and more. No sign-up, no uploads.', path: '/tools', jsonLds });
  return page({ headHtml, bodyHtml });
}

/* ---------------- TOOL PAGE ---------------- */
export function toolPage(tool, content, tools, related, marked) {
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: content.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  const howtoLd = { '@context': 'https://schema.org', '@type': 'HowTo', name: content.h1, step: content.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })) };
  const breadLd = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ name: 'Home', url: '/' }, { name: 'All Tools', url: '/tools' }, { name: tool.name, url: '/' + tool.slug }].map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE.url + it.url })) };
  const swLd = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: `${tool.name} — ${SITE.name}`, applicationCategory: 'Productivity', operatingSystem: 'Any (runs in a web browser)', url: `${SITE.url}/${tool.slug}`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, description: content.metaDescription };

  const toolFonts = tool.id === 'sign' ? `<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Dancing+Script:wght@600&family=Great+Vibes&family=Satisfy&display=swap" rel="stylesheet">` : '';

  const bodyHtml = `${header(tools)}
<main id="main">
${breadcrumbs([{ name: 'Home', url: '/' }, { name: 'All Tools', url: '/tools' }, { name: tool.name, url: '/' + tool.slug }])}
<section class="thero">
  ${wrap(`
  <div class="eye">${CATEGORIES.find((c) => c.id === tool.cat)?.icon || ''} ${esc(CATEGORIES.find((c) => c.id === tool.cat)?.label || '')}</div>
  <h1 class="sh">${esc(content.h1)}</h1>
  <p class="ss">${esc(content.intro)}</p>
  <div class="chips">
    <span class="chip">🔒 Runs in your browser</span>
    <span class="chip">🆓 Free, no sign-up</span>
    <span class="chip">🚫 No watermark</span>
  </div>`)}
</section>

<section class="sec" id="tool-wrap">
  ${wrap(`<div id="tool-app" class="tapp" data-tool="${tool.id}" data-name="${attr(tool.name)}" data-button="${attr(content.steps?.[content.steps.length - 1]?.title || 'Process File')}">
    <noscript><p>This tool needs JavaScript enabled in your browser to run — all processing happens locally on your device.</p></noscript>
    <div class="tool-loading">Loading ${esc(tool.name)}…</div>
  </div>
  <p class="note">${esc(tool.notes)}</p>`)}
</section>
<script src="/assets/js/app.js?v=__V__" type="module"></script>

<section class="sec bg2">
  ${wrap(`
  <h2 class="sh2">How to ${esc(content.h1.replace(/^(How to|Free |Online )/i, '')).trim()}</h2>
  <div class="hg">
  ${content.steps.map((s, i) => `<div class="hc"><div class="hn">${i + 1}</div><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join('\n  ')}
  </div>`)}
</section>

<section class="sec">
  ${wrap(`
  <h2 class="sh2">Why Use This Tool</h2>
  <div class="fg">
  ${content.features.map((f) => `<div class="fc"><div class="fci">${f.icon}</div><div class="fct">${esc(f.title)}</div><div class="fcd">${esc(f.text)}</div></div>`).join('\n  ')}
  </div>`)}
</section>

<section class="sec bg2" id="about-tool">
  ${wrap(`<article>${marked.parse(content.article)}</article>
  ${content.limits?.length ? `<div class="limits"><strong>Good to know:</strong><ul>${content.limits.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>` : ''}`)}
</section>

<section class="sec">
  ${wrap(`
  <h2 class="sh2">Who Uses ${esc(tool.name)}</h2>
  <ul class="usecases">
  ${content.useCases.map((u) => `<li>${esc(u)}</li>`).join('\n  ')}
  </ul>`)}
</section>

<section class="sec bg2" id="faq">
  ${wrap(`
  <h2 class="sh2">Frequently Asked Questions</h2>
  <div class="fqw">
  ${content.faqs.map((f, i) => `<details class="fqi"${i === 0 ? ' open' : ''}><summary class="fqq">${esc(f.q)}<span class="fqc">⌄</span></summary><div class="fqa"><p>${esc(f.a)}</p></div></details>`).join('\n  ')}
  </div>`)}
</section>

${related.length ? `<section class="sec">
  ${wrap(`
  <h2 class="sh2">Related Tools</h2>
  <div class="tg">
  ${related.map(toolCard).join('\n  ')}
  </div>`)}
</section>` : ''}

<section id="cta">
  <h2>Try ${esc(tool.name)} Now</h2>
  <p>Free, in your browser, no sign-up.</p>
  <a class="cbtn" href="#tool-wrap">Scroll to Tool ↑</a>
</section>
</main>
${footer(tools)}`;
  const headHtml = head({ title: content.titleCore, description: content.metaDescription, path: '/' + tool.slug, jsonLds: [swLd, howtoLd, faqLd, breadLd], extra: toolFonts });
  return page({ headHtml, bodyHtml, bodyClass: 'tool-page' });
}

/* ---------------- BLOG ---------------- */
export function blogIndexPage(posts, tools) {
  const cards = posts.map((p) => `<a class="bcard" href="/blog/${p.slug}">
    <div class="bcat">${esc(p.data.category || 'Guides')}</div>
    <h3>${esc(p.data.title)}</h3>
    <p>${esc(p.data.description)}</p>
    <div class="bmeta">${fmtDate(p.data.date)}</div>
  </a>`).join('\n  ');
  const bodyHtml = `${header(tools)}
<main id="main">
${breadcrumbs([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }])}
<section class="sec">
  ${wrap(`
  <div class="eye">The FASTPDF Blog</div>
  <h1 class="sh">Guides, Tips & Deep Dives on PDFs</h1>
  <p class="ss">Practical, specific write-ups — not filler.</p>
  <div class="bgrid">
  ${cards}
  </div>`)}
</section>
</main>
${footer(tools)}`;
  const headHtml = head({ title: 'PDF Guides & Tips', description: 'Practical guides on merging, compressing, converting, signing and securing PDF files — and how FASTPDF’s browser-based tools handle each one.', path: '/blog' });
  return page({ headHtml, bodyHtml });
}

export function blogPostPage(post, tools, marked, allPosts) {
  const { data, body, slug } = post;
  const related = (data.tools || []).map((s) => tools.find((t) => t.slug === s)).filter(Boolean);
  const moreposts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);
  const html = marked.parse(body);
  const headingRe = /<h2[^>]*>(.*?)<\/h2>/g; const toc = []; let m;
  while ((m = headingRe.exec(html))) toc.push(m[1].replace(/<[^>]+>/g, ''));

  const bodyHtml = `${header(tools)}
<main id="main">
${breadcrumbs([{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog' }, { name: data.title, url: '/blog/' + slug }])}
<article class="sec blog-post">
  ${wrap(`
  <div class="eye">${esc(data.category || 'Guides')}</div>
  <h1 class="sh" style="text-align:left">${esc(data.title)}</h1>
  <div class="bmeta2">${fmtDate(data.date)} · ${Math.max(2, Math.round(body.split(/\s+/).length / 220))} min read</div>
  <div class="bbody prose">${html}</div>
  ${related.length ? `<div class="btools"><strong>Tools mentioned:</strong> ${related.map((t) => `<a href="/${t.slug}">${t.icon} ${esc(t.name)}</a>`).join(' · ')}</div>` : ''}
  `)}
</article>
${moreposts.length ? `<section class="sec bg2">${wrap(`<h2 class="sh2">More From the Blog</h2><div class="bgrid">
  ${moreposts.map((p) => `<a class="bcard" href="/blog/${p.slug}"><div class="bcat">${esc(p.data.category || 'Guides')}</div><h3>${esc(p.data.title)}</h3><p>${esc(p.data.description)}</p></a>`).join('\n  ')}
  </div>`)}</section>` : ''}
</main>
${footer(tools)}`;
  const jsonLds = [{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: data.title, description: data.description, datePublished: isoDate(data.date), dateModified: isoDate(data.date), author: { '@type': 'Organization', name: SITE.name }, publisher: { '@type': 'Organization', name: SITE.name }, mainEntityOfPage: `${SITE.url}/blog/${slug}` }];
  const headHtml = head({ title: data.title, description: data.description, path: '/blog/' + slug, jsonLds });
  return page({ headHtml, bodyHtml, bodyClass: 'blog-page' });
}

/* ---------------- STATIC PAGES ---------------- */
export function aboutPage(tools) {
  const bodyHtml = `${header(tools)}
<main id="main">
${breadcrumbs([{ name: 'Home', url: '/' }, { name: 'About', url: '/about' }])}
<section class="sec">${wrap(`
  <h1 class="sh">About ${SITE.name}</h1>
  <article class="prose">
  <p>${SITE.name} is a set of 20 PDF tools that run entirely as JavaScript in your own browser tab. There is no server that receives your file, no account, and no watermark on what you download.</p>
  <h2>Why browser-based?</h2>
  <p>Most "free" PDF tools work by uploading your file to a server, processing it there, and sending back a result. That means your document — which might be a contract, a tax form, a medical record — passes through someone else's infrastructure. ${SITE.name} avoids that entirely: every tool here uses open-source libraries (pdf-lib, pdf.js, and others) loaded into your browser, and the actual merging, compressing, converting or signing happens on your own device.</p>
  <h2>The one exception</h2>
  <p>The OCR tool downloads a text-recognition engine (Tesseract.js) from a public CDN the first time you use it — that download is just code, not your file, but it does need an internet connection once. Every other tool works fully offline after the page has loaded.</p>
  <h2>What this means in practice</h2>
  <ul><li>We cannot read your documents, because they never reach us.</li><li>There is nothing to hack on our end, because there's no file storage to breach.</li><li>Processing speed depends on your own device, not a server queue.</li></ul>
  <p>Questions or feedback? <a href="/contact">Get in touch</a>.</p>
  </article>`)}</section>
</main>
${footer(tools)}`;
  const headHtml = head({ title: `About ${SITE.name}`, description: `${SITE.name} is a set of free PDF tools that run entirely in your browser — no uploads, no account. Learn how and why.`, path: '/about' });
  return page({ headHtml, bodyHtml });
}

export function privacyPage(tools) {
  const bodyHtml = `${header(tools)}
<main id="main">
${breadcrumbs([{ name: 'Home', url: '/' }, { name: 'Privacy', url: '/privacy' }])}
<section class="sec">${wrap(`
  <h1 class="sh">Privacy Policy</h1>
  <article class="prose">
  <p>Last updated: ${fmtDate(new Date().toISOString().slice(0, 10))}</p>
  <h2>Your files</h2>
  <p>${SITE.name}'s PDF tools run as JavaScript in your browser. When you choose a file, it is read and processed locally on your device using your browser's memory — it is not uploaded to any ${SITE.name} server. We have no access to the contents of your files and no copy is retained anywhere by us.</p>
  <h2>The OCR exception</h2>
  <p>The OCR tool loads a third-party open-source recognition engine (Tesseract.js) from a public content delivery network (jsDelivr) the first time it runs. That request downloads program code only; your PDF or image data is not sent as part of it, and recognition still happens locally in your browser.</p>
  <h2>Analytics and cookies</h2>
  <p>${SITE.name} does not use tracking cookies or third-party advertising scripts. Standard web server logs (IP address, user agent, requested page) may be kept briefly by our hosting provider for security and abuse prevention, as is normal for any website.</p>
  <h2>Fonts and external resources</h2>
  <p>Pages load fonts from Google Fonts and, for OCR only, the recognition engine from jsDelivr. These providers may see that a request came from your browser (standard for any site using a CDN), governed by their own privacy policies.</p>
  <h2>Contact</h2>
  <p>Questions about this policy: <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  </article>`)}</section>
</main>
${footer(tools)}`;
  const headHtml = head({ title: 'Privacy Policy', description: `How ${SITE.name} handles your data — in short: your files are processed locally in your browser and never uploaded.`, path: '/privacy' });
  return page({ headHtml, bodyHtml });
}

export function termsPage(tools) {
  const bodyHtml = `${header(tools)}
<main id="main">
${breadcrumbs([{ name: 'Home', url: '/' }, { name: 'Terms', url: '/terms' }])}
<section class="sec">${wrap(`
  <h1 class="sh">Terms of Use</h1>
  <article class="prose">
  <p>Last updated: ${fmtDate(new Date().toISOString().slice(0, 10))}</p>
  <h2>The service</h2>
  <p>${SITE.name} provides free, browser-based PDF tools "as is", without warranty of any kind. Because all processing happens on your own device, we have no visibility into what you process and no ability to recover a file you did not save.</p>
  <h2>Your responsibility</h2>
  <p>You are responsible for the legality of the files you process and for keeping your own backups. Tools like Protect PDF rely on a password you choose — if you lose that password, we have no way to recover the file, because we never had a copy of it.</p>
  <h2>No warranty on conversions</h2>
  <p>Conversions (e.g. PDF to Word, Word to PDF) aim for high fidelity but cannot guarantee a pixel-perfect match to the original, especially for complex layouts. Review output before relying on it for anything important.</p>
  <h2>Acceptable use</h2>
  <p>Don't use ${SITE.name} to process content you don't have the right to process, or to attempt to disrupt or reverse-engineer the service beyond normal use.</p>
  <h2>Changes</h2>
  <p>We may update these terms from time to time; continued use after a change means you accept the update.</p>
  <h2>Contact</h2>
  <p><a href="mailto:${SITE.email}">${SITE.email}</a></p>
  </article>`)}</section>
</main>
${footer(tools)}`;
  const headHtml = head({ title: 'Terms of Use', description: `The terms for using ${SITE.name}'s free, browser-based PDF tools.`, path: '/terms' });
  return page({ headHtml, bodyHtml });
}

export function contactPage(tools) {
  const bodyHtml = `${header(tools)}
<main id="main">
${breadcrumbs([{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact' }])}
<section class="sec">${wrap(`
  <h1 class="sh">Contact Us</h1>
  <p class="ss">Questions, bug reports, or a tool not working as expected — let us know.</p>
  <form class="cform" id="cform" action="mailto:${SITE.email}" method="post" enctype="text/plain">
    <label class="ol">Your name<input class="ti2" type="text" name="name" required></label>
    <label class="ol">Your email<input class="ti2" type="email" name="email" required></label>
    <label class="ol">Message<textarea class="ti2" name="message" rows="5" required></textarea></label>
    <button type="submit" class="msub" style="margin-top:4px">Send Message</button>
    <p class="note" style="text-align:left">This opens your own email app addressed to ${SITE.email} — we don't run a server-side contact form, consistent with not running your files through one either.</p>
  </form>
  <script src="/assets/js/contact.js?v=__V__" type="module"></script>`)}</section>
</main>
${footer(tools)}`;
  const headHtml = head({ title: 'Contact', description: `Get in touch with the ${SITE.name} team.`, path: '/contact' });
  return page({ headHtml, bodyHtml });
}

export function notFoundPage(tools) {
  const bodyHtml = `${header(tools)}
<main id="main">
<section class="sec" style="text-align:center">${wrap(`
  <div class="eye">404</div>
  <h1 class="sh">Page Not Found</h1>
  <p class="ss">That page doesn't exist. Try one of the tools below.</p>
  <a class="bth p" href="/tools" style="display:inline-flex;margin-bottom:40px">Browse All Tools</a>
  <div class="tg">${tools.slice(0, 8).map(toolCard).join('\n  ')}</div>`)}</section>
</main>
${footer(tools)}`;
  const headHtml = head({ title: 'Page Not Found', description: 'The page you requested could not be found.', path: '/404', noindex: true });
  return page({ headHtml, bodyHtml });
}
