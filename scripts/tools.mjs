import {escapeHtml} from '../public/present.js';
import {STATE_OPTIONS, TOOL_PATH} from '../public/pet-emergency-card-core.js';

export const TOOL_LASTMOD = '2026-12-29';
export {TOOL_PATH};

export function generateToolPages({pageShell, crumbs, jsonLdHelpers}) {
  return [petEmergencyCardPage({pageShell, crumbs, jsonLdHelpers})];
}

function petEmergencyCardPage({pageShell, crumbs, jsonLdHelpers}) {
  const {canonicalUrl, breadcrumbNode} = jsonLdHelpers;
  const path = TOOL_PATH;
  const title = 'Printable pet emergency card — Vet After Hours';
  const description = 'Make a free printable pet emergency card in your browser. Add your pet, owner contacts, regular vet and an after-hours clinic from the directory. Details stay on your device.';
  const stateOptions = STATE_OPTIONS.map(option => `<option value="${escapeHtml(option.code)}">${escapeHtml(option.label)}</option>`).join('');
  const body = `${crumbs([{href: '/', label: 'Home'}, {label: 'Pet emergency card'}])}
<p class="guide-kicker">Free printable tool</p>
<h1>Pet emergency card</h1>
<p class="lede">Fill in a short card with your pet’s details, your contacts and an after-hours clinic. Print it for the fridge or carrier, or save a PNG on your phone. Most fields are optional.</p>
<p>Keep a copy where a neighbour, pet sitter or family member can find it quickly. If your pet is unwell now, <a href="/">find an after-hours vet</a> and call before travelling. For a packing list, see the <a href="/guides/pet-emergency-kit-australia">pet emergency kit checklist</a>.</p>
<aside class="guide-callout tip"><p><strong>Private by design.</strong> Everything you type stays in this browser. This tool has no account and no server copy. Details are not added to the page address. Save on this device only if you want to, and use Erase to remove a saved copy.</p></aside>
<nav class="card-mobile-jumps" aria-label="Card shortcuts"><a href="#card-preview-panel">See the card</a><a href="#card-actions">Print or download</a></nav>
<div class="card-tool">
<div class="card-tool-form">
<h2>Your details</h2>
<p class="card-tool-help">Use only what you want on the printed card. Leave anything blank if you prefer.</p>
<div class="card-fields" id="card-fields">
${field('petName', 'Pet name')}
<div class="card-field-row">
${field('species', 'Species', {placeholder: 'Dog, cat or other'})}
${field('breed', 'Breed')}
</div>
<div class="card-field-row">
${field('age', 'Age')}
${field('weight', 'Weight')}
</div>
<div class="card-field">
<label for="microchip">Microchip number</label>
<input id="microchip" type="text" inputmode="numeric" autocomplete="off" spellcheck="false">
<p class="field-hint" id="microchip-hint">If you need to check which registry holds the chip, try <a href="https://petaddress.com.au/" target="_blank" rel="noopener noreferrer">Pet Address</a>. State registers include the <a href="https://www.petregistry.olg.nsw.gov.au/" target="_blank" rel="noopener noreferrer">NSW Pet Registry</a> and, in South Australia, <a href="https://dogsandcatsonline.com.au/" target="_blank" rel="noopener noreferrer">Dogs and Cats Online</a>. This tool does not look up microchip records.</p>
</div>
${area('medical', 'Medical conditions, allergies and medications', 5)}
<div class="card-field-row">
${field('ownerName', 'Owner name', {autocomplete: 'name'})}
${field('ownerPhone', 'Owner phone', {type: 'tel', autocomplete: 'tel'})}
</div>
${field('backupContact', 'Backup contact', {placeholder: 'Name and phone'})}
<div class="card-field-row">
${field('regularVet', 'Regular vet')}
${field('regularVetPhone', 'Regular vet phone', {type: 'tel'})}
</div>
${field('insurance', 'Pet insurance details (optional)', {placeholder: 'Insurer and policy number'})}
</div>
<h2>After-hours clinic</h2>
<p class="card-tool-help">Search the directory by state and suburb or clinic name, or type a clinic yourself. Choosing a listing fills in the published name, after-hours phone, address and important notes. It does not mean the clinic is open now.</p>
<div class="clinic-picker">
<div class="card-field-row">
<div class="card-field">
<label for="clinic-state">State or territory</label>
<select id="clinic-state">${stateOptions}</select>
</div>
<div class="card-field">
<label for="clinic-query">Suburb or clinic name</label>
<input id="clinic-query" type="search" autocomplete="off" spellcheck="false" aria-describedby="clinic-results-summary">
</div>
</div>
<p id="clinic-results-summary" class="card-tool-help" role="status">Loading listed clinics…</p>
<ul id="clinic-results" class="clinic-results"></ul>
<p id="clinic-choice-status" class="card-tool-help" role="status"></p>
</div>
<div class="card-fields">
${field('clinicName', 'After-hours clinic name')}
${field('clinicPhone', 'After-hours clinic phone', {type: 'tel'})}
${area('clinicAddress', 'After-hours clinic address', 2)}
${area('clinicNotes', 'Clinic notes and caveats', 5)}
</div>
<div class="card-save">
<label class="save-toggle" for="save-on-device"><input id="save-on-device" type="checkbox"> Save these details on this device</label>
<p class="field-hint">Saving is optional and stays in this browser. Untick the box or choose Erase to delete a saved copy.</p>
</div>
<div class="card-actions-row" id="card-actions">
<button type="button" class="button primary" id="print-card">Print or save as PDF</button>
<button type="button" class="button secondary" id="download-card">Download PNG for your phone</button>
<button type="button" class="button secondary" id="erase-card">Erase details</button>
</div>
<p id="card-status" class="card-tool-help" role="status"></p>
</div>
<div class="card-tool-preview" id="card-preview-panel">
<h2>Live preview</h2>
<article class="emergency-card" id="card-preview" aria-labelledby="card-preview-title"></article>
<canvas id="card-canvas" class="card-canvas" width="1080" height="720" hidden></canvas>
<div class="card-actions-row card-preview-actions">
<button type="button" class="button primary" id="print-card-preview">Print or save as PDF</button>
<button type="button" class="button secondary" id="download-card-preview">Download PNG for your phone</button>
</div>
</div>
</div>
<div class="card-sticky-actions" aria-label="Print or download the card">
<button type="button" class="button primary" id="print-card-sticky">Print</button>
<button type="button" class="button secondary" id="download-card-sticky">Download PNG</button>
</div>
<section>
<h2>How to use the card</h2>
<p>Print the card and keep one copy on the fridge and another with the carrier or travel kit. The print view shows only the card and is laid out for one A4 page. You can also use your browser’s print dialog to save a PDF.</p>
<p>Download the PNG if you want the same details on your phone. Long notes wrap onto extra lines so nothing is silently cut off. Update the card when phone numbers, medications or clinic details change.</p>
<p>The card includes the Animal Poisons Helpline on 1300 869 738, a 24/7 paid service, and a reminder to call ahead. Always confirm a clinic can see your pet before you leave home.</p>
</section>
<nav aria-label="Related pages"><h2>Related pages</h2><ul class="related"><li><a href="/">Find an after-hours vet</a></li><li><a href="/guides/pet-emergency-kit-australia">Pet emergency kit checklist</a></li><li><a href="/guides">All pet emergency guides</a></li><li><a href="/information">Privacy and data sources</a></li></ul></nav>
<aside class="guide-disclaimer"><p>This tool helps you record details you already know. It is not veterinary advice, a booking service or a live clinic status check. Call a vet if you are unsure.</p></aside>
<noscript><p class="noscript">This card tool needs JavaScript so the preview, print view and PNG stay in your browser.</p></noscript>`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl(path)}#webpage`,
        url: canonicalUrl(path),
        name: title,
        description,
        dateModified: TOOL_LASTMOD,
        inLanguage: 'en-AU',
        isPartOf: {'@id': 'https://www.vetafterhours.au/#website'},
      },
      breadcrumbNode(path, [{href: '/', label: 'Home'}, {label: 'Pet emergency card'}]),
    ],
  };
  return {
    path,
    file: 'tools/pet-emergency-card.html',
    lastmod: TOOL_LASTMOD,
    html: pageShell({
      title,
      description,
      path,
      jsonLd,
      body,
      ogType: 'website',
      mainClass: 'wrap info-page card-tool-page',
      scripts: ['/pet-emergency-card.js'],
    }),
  };
}

function field(id, label, {type = 'text', placeholder = '', autocomplete = 'off'} = {}) {
  const placeholderAttr = placeholder ? ` placeholder="${escapeHtml(placeholder)}"` : '';
  return `<div class="card-field"><label for="${escapeHtml(id)}">${escapeHtml(label)}</label><input id="${escapeHtml(id)}" type="${escapeHtml(type)}" autocomplete="${escapeHtml(autocomplete)}"${placeholderAttr}></div>`;
}

function area(id, label, rows = 3) {
  return `<div class="card-field"><label for="${escapeHtml(id)}">${escapeHtml(label)}</label><textarea id="${escapeHtml(id)}" rows="${Number(rows) || 3}" autocomplete="off"></textarea></div>`;
}
