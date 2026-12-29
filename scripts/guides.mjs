import {readFileSync} from 'node:fs';
import {escapeHtml} from '../public/present.js';

export const GUIDES_LASTMOD = '2026-12-28';
export const GUIDES_PATH = '/guides';

const MONTHS_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function loadGuidesDoc() {
  const doc = JSON.parse(readFileSync(new URL('../public/data/guides.json', import.meta.url), 'utf8'));
  if (!doc?.index || !Array.isArray(doc.guides) || doc.guides.length !== 6) throw new Error('Guides data is incomplete');
  const order = doc.index.guideOrder;
  if (!Array.isArray(order) || order.length !== 6) throw new Error('Guides index order is incomplete');
  const bySlug = new Map(doc.guides.map(guide => [guide.slug, guide]));
  if (bySlug.size !== 6) throw new Error('Guide slugs must be unique');
  for (const slug of order) {
    const guide = bySlug.get(slug);
    if (!guide) throw new Error(`Missing guide ${slug}`);
    if (guide.path !== `/guides/${slug}`) throw new Error(`Guide path mismatch for ${slug}`);
    if (guide.image !== `/images/guides/${slug}.jpg`) throw new Error(`Guide image mismatch for ${slug}`);
    if (guide.updatedDate !== GUIDES_LASTMOD) throw new Error(`Guide date mismatch for ${slug}`);
  }
  if (doc.index.path !== GUIDES_PATH) throw new Error('Guides index path mismatch');
  if (doc.index.updatedDate !== GUIDES_LASTMOD) throw new Error('Guides index date mismatch');
  return {
    ...doc,
    guides: order.map(slug => bySlug.get(slug)),
  };
}

export function generateGuidePages(doc, {pageShell, crumbs, jsonLdHelpers}) {
  const {canonicalUrl, breadcrumbNode} = jsonLdHelpers;
  return [guidesIndexPage(doc, {pageShell, crumbs, canonicalUrl, breadcrumbNode}), ...doc.guides.map(guide => guideArticlePage(guide, doc, {pageShell, crumbs, canonicalUrl, breadcrumbNode}))];
}

function guidesIndexPage(doc, helpers) {
  const {pageShell, crumbs, canonicalUrl, breadcrumbNode} = helpers;
  const index = doc.index;
  const path = index.path;
  const cards = doc.guides.map(guide => guideCard(guide)).join('');
  const body = `${crumbs([{href: '/', label: 'Home'}, {label: 'Guides'}])}
<p class="guide-kicker">${escapeHtml(index.eyebrow)}</p>
<h1>${escapeHtml(index.title)}</h1>
<p class="guide-meta">Updated ${escapeHtml(formatGuideDate(index.updatedDate))}</p>
<p class="lede">${escapeHtml(index.summary)}</p>
${index.intro.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('\n')}
${quickAction(index.quickAction)}
<p class="guide-home-link"><a href="/">Find a nearby after-hours vet</a></p>
<div class="guide-cards">${cards}</div>
${relatedLinks('After-hours vets by state', index.relatedStates)}
${toolLink()}
${disclaimer(index.disclaimer)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl(path)}#webpage`,
        url: canonicalUrl(path),
        name: index.metaTitle,
        description: index.metaDescription,
        dateModified: index.updatedDate,
        inLanguage: 'en-AU',
        isPartOf: {'@id': 'https://www.vetafterhours.au/#website'},
        primaryImageOfPage: absoluteImage(index.image),
        mainEntity: {'@id': `${canonicalUrl(path)}#list`},
      },
      {
        '@type': 'ItemList',
        '@id': `${canonicalUrl(path)}#list`,
        name: index.title,
        numberOfItems: doc.guides.length,
        itemListElement: doc.guides.map((guide, position) => ({
          '@type': 'ListItem',
          position: position + 1,
          name: guide.title,
          url: canonicalUrl(guide.path),
        })),
      },
      breadcrumbNode(path, [{href: '/', label: 'Home'}, {label: 'Guides'}]),
    ],
  };
  return {
    path,
    file: 'guides.html',
    lastmod: index.updatedDate,
    html: pageShell({
      title: index.metaTitle,
      description: index.metaDescription,
      path,
      jsonLd,
      body,
      ogType: 'website',
      image: absoluteImage(index.image),
      imageAlt: index.imageAlt,
      twitterCard: 'summary_large_image',
      mainClass: 'wrap info-page guide-page',
    }),
  };
}

function guideArticlePage(guide, doc, helpers) {
  const {pageShell, crumbs, canonicalUrl, breadcrumbNode} = helpers;
  const path = guide.path;
  const sections = guide.sections.map(renderSection).join('\n');
  const checklist = renderChecklist(guide.checklist);
  const faqs = renderFaqs(guide.faqs);
  const body = `${crumbs([{href: '/', label: 'Home'}, {href: '/guides', label: 'Guides'}, {label: guide.title}])}
<p class="guide-kicker">${escapeHtml(guide.eyebrow)}</p>
<h1>${escapeHtml(guide.title)}</h1>
<p class="guide-meta">${escapeHtml(guide.readingTime)} · Updated ${escapeHtml(formatGuideDate(guide.updatedDate))}</p>
<img class="guide-hero" src="${escapeHtml(guide.image)}" width="1200" height="675" alt="${escapeHtml(guide.imageAlt)}">
${quickAction(guide.quickAction)}
${sections}
${checklist}
${faqs}
${relatedLinks('After-hours vets by state', guide.relatedStates)}
${sourcesList(guide.sources)}
${relatedLinks('Other guides', guide.relatedGuides)}
${guide.slug === 'pet-emergency-kit-australia' ? toolLink('Keep a one-page card with the kit') : ''}
${disclaimer(guide.disclaimer)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonicalUrl(path)}#article`,
        headline: guide.title,
        description: guide.metaDescription,
        image: absoluteImage(guide.image),
        datePublished: guide.updatedDate,
        dateModified: guide.updatedDate,
        inLanguage: 'en-AU',
        author: {'@type': 'Organization', name: 'Vet After Hours', url: 'https://www.vetafterhours.au/'},
        publisher: {'@type': 'Organization', name: 'Vet After Hours', url: 'https://www.vetafterhours.au/'},
        mainEntityOfPage: canonicalUrl(path),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl(path)}#faq`,
        mainEntity: guide.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {'@type': 'Answer', text: faq.a},
        })),
      },
      breadcrumbNode(path, [{href: '/', label: 'Home'}, {href: '/guides', label: 'Guides'}, {label: guide.title}]),
    ],
  };
  return {
    path,
    file: `guides/${guide.slug}.html`,
    lastmod: guide.updatedDate,
    html: pageShell({
      title: guide.metaTitle,
      description: guide.metaDescription,
      path,
      jsonLd,
      body,
      ogType: 'article',
      image: absoluteImage(guide.image),
      imageAlt: guide.imageAlt,
      twitterCard: 'summary_large_image',
      mainClass: 'wrap info-page guide-page',
    }),
  };
}

function guideCard(guide) {
  return `<article class="guide-card">
<a href="${escapeHtml(guide.path)}">
<img src="${escapeHtml(guide.image)}" width="1200" height="675" alt="${escapeHtml(guide.imageAlt)}">
<p class="guide-kicker">${escapeHtml(guide.eyebrow)}</p>
<h2>${escapeHtml(guide.title)}</h2>
<p>${escapeHtml(guide.summary)}</p>
<p class="guide-meta">${escapeHtml(guide.readingTime)}</p>
<span class="guide-card-link">Read the guide</span>
</a>
</article>`;
}

function renderSection(section) {
  const paragraphs = (section.paragraphs || []).map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('\n');
  const bullets = section.bullets?.length ? `<ul>${section.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : '';
  const warning = section.warning ? `<aside class="guide-callout warning"><p><strong>Warning.</strong> ${escapeHtml(section.warning)}</p></aside>` : '';
  const tip = section.tip ? `<aside class="guide-callout tip"><p><strong>Tip.</strong> ${escapeHtml(section.tip)}</p></aside>` : '';
  return `<section>
<h2>${escapeHtml(section.heading)}</h2>
${paragraphs}
${bullets}
${warning}
${tip}
</section>`;
}

function renderChecklist(checklist) {
  if (!Array.isArray(checklist) || !checklist.length) return '';
  const groups = checklist.map(group => `<h3>${escapeHtml(group.heading)}</h3><ul class="guide-checklist">${group.items.map(item => `<li>${escapeHtml(item.label)}</li>`).join('')}</ul>`).join('');
  return `<section>
<h2>Pet emergency kit checklist</h2>
${groups}
</section>`;
}

function renderFaqs(faqs) {
  if (!Array.isArray(faqs) || !faqs.length) return '';
  const items = faqs.map(faq => `<div class="guide-faq-item"><h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p></div>`).join('');
  return `<section class="guide-faq" aria-labelledby="faq-title">
<h2 id="faq-title">Frequently asked questions</h2>
${items}
</section>`;
}

function quickAction(action) {
  return `<aside class="guide-quick-action">
<h2>${escapeHtml(action.heading)}</h2>
<p>${escapeHtml(action.text)}</p>
<a class="button primary" href="${escapeHtml(action.link.href)}">${escapeHtml(action.link.label)}</a>
</aside>`;
}

function relatedLinks(heading, links) {
  if (!Array.isArray(links) || !links.length) return '';
  return `<nav aria-label="${escapeHtml(heading)}"><h2>${escapeHtml(heading)}</h2><ul class="related">${links.map(link => `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`).join('')}</ul></nav>`;
}

function sourcesList(sources) {
  if (!Array.isArray(sources) || !sources.length) return '';
  return `<section>
<h2>Sources</h2>
<ul class="related">${sources.map(source => `<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.name)}</a></li>`).join('')}</ul>
</section>`;
}

function disclaimer(text) {
  return `<aside class="guide-disclaimer"><p>${escapeHtml(text)}</p></aside>`;
}

function toolLink(heading = 'Free printable tool') {
  return `<aside class="guide-tool-link">
<h2>${escapeHtml(heading)}</h2>
<p>Make a printable pet emergency card with your contacts, medical notes and an after-hours clinic. The details stay in your browser.</p>
<p><a href="/tools/pet-emergency-card">Create a pet emergency card</a></p>
</aside>`;
}

function absoluteImage(path) {
  return `https://www.vetafterhours.au${path}`;
}

function formatGuideDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!match) return '';
  const month = MONTHS_FULL[Number(match[2]) - 1];
  const day = Number(match[3]);
  if (!month || day < 1 || day > 31) return '';
  return `${day} ${month} ${match[1]}`;
}
