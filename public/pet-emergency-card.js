import {
  CALL_AHEAD_REMINDER,
  CARD_CREDIT,
  FIELD_IDS,
  HELPLINE_NOTE,
  PNG_FILENAME,
  cardSections,
  clearSavedCard,
  clinicPickerDetails,
  drawEmergencyCard,
  emptyFields,
  fieldsAreEmpty,
  filterClinics,
  loadSavedCard,
  readFields,
  saveCard,
} from './pet-emergency-card-core.js';

const $ = id => document.getElementById(id);
const state = {clinics: [], selectedId: ''};

function currentFields() {
  const fields = emptyFields();
  for (const id of FIELD_IDS) fields[id] = $(id)?.value ?? '';
  return readFields(fields);
}

function growTextarea(node) {
  if (!node || node.tagName !== 'TEXTAREA') return;
  node.style.height = 'auto';
  node.style.height = `${Math.max(node.scrollHeight + 4, 92)}px`;
}

function growAllTextareas() {
  for (const id of ['medical', 'clinicAddress', 'clinicNotes']) growTextarea($(id));
}

function setFields(fields) {
  const data = readFields(fields);
  for (const id of FIELD_IDS) {
    if ($(id)) $(id).value = data[id];
  }
  growAllTextareas();
}

function setStatus(message) {
  const node = $('card-status');
  if (node) node.textContent = message || '';
}

function persistIfOptedIn() {
  if (!$('save-on-device')?.checked) return;
  try {
    saveCard(localStorage, currentFields());
    setStatus('Saved on this device.');
  } catch {
    setStatus('This browser could not save the card on the device.');
  }
}

function renderPreview() {
  const preview = $('card-preview');
  if (!preview) return;
  preview.replaceChildren();
  const title = document.createElement('p');
  title.className = 'emergency-card-kicker';
  title.textContent = 'Pet emergency card';
  preview.append(title);

  const heading = document.createElement('h2');
  heading.id = 'card-preview-title';
  heading.textContent = currentFields().petName || 'Your pet';
  preview.append(heading);

  const sections = cardSections(currentFields());
  const hasRows = sections.some(section => section.rows.length);
  if (!hasRows) {
    const empty = document.createElement('p');
    empty.className = 'emergency-card-empty';
    empty.textContent = 'Fill in any details you know. Empty fields stay off the card.';
    preview.append(empty);
  }

  for (const section of sections) {
    if (!section.rows.length) continue;
    const block = document.createElement('section');
    const h3 = document.createElement('h3');
    h3.textContent = section.heading;
    block.append(h3);
    const list = document.createElement('dl');
    for (const row of section.rows) {
      const dt = document.createElement('dt');
      dt.textContent = row.label;
      const dd = document.createElement('dd');
      dd.textContent = row.value;
      list.append(dt, dd);
    }
    block.append(list);
    preview.append(block);
  }

  const helpline = document.createElement('p');
  helpline.className = 'emergency-card-helpline';
  helpline.textContent = HELPLINE_NOTE;
  const reminder = document.createElement('p');
  reminder.className = 'emergency-card-reminder';
  reminder.textContent = CALL_AHEAD_REMINDER;
  const credit = document.createElement('p');
  credit.className = 'emergency-card-credit';
  credit.textContent = CARD_CREDIT;
  preview.append(helpline, reminder, credit);
}

function renderClinicResults() {
  const list = $('clinic-results');
  const summary = $('clinic-results-summary');
  if (!list || !summary) return;
  list.replaceChildren();
  if (!state.clinics.length) {
    summary.textContent = 'Clinic list is unavailable. You can still type the clinic details yourself.';
    return;
  }
  const matches = filterClinics(state.clinics, {
    state: $('clinic-state')?.value || '',
    query: $('clinic-query')?.value || '',
  });
  const shown = matches.slice(0, 12);
  if (!matches.length) {
    summary.textContent = 'No listed clinic matches that search. Try another suburb or name, or enter the clinic yourself.';
    return;
  }
  summary.textContent = matches.length > shown.length
    ? `${matches.length} listed clinics match. Showing the first ${shown.length}. Narrow the search by suburb or clinic name.`
    : `${matches.length} listed clinic${matches.length === 1 ? '' : 's'} match. Choose one to fill in the after-hours details.`;
  for (const clinic of shown) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'clinic-choice';
    button.setAttribute('aria-pressed', String(state.selectedId === clinic.id));
    const name = document.createElement('strong');
    name.textContent = clinic.name;
    const meta = document.createElement('span');
    meta.textContent = `${clinic.suburb} ${clinic.state}${clinic.existing_clients_only ? ' · Existing clients only' : ''}`;
    button.append(name, meta);
    button.addEventListener('click', () => selectClinic(clinic));
    item.append(button);
    list.append(item);
  }
}

function selectClinic(clinic) {
  state.selectedId = clinic.id;
  const details = clinicPickerDetails(clinic);
  $('clinicName').value = details.clinicName;
  $('clinicPhone').value = details.clinicPhone;
  $('clinicAddress').value = details.clinicAddress;
  $('clinicNotes').value = details.clinicNotes;
  growAllTextareas();
  $('clinic-choice-status').textContent = `${clinic.name} added to the card. Check the notes, then call before travelling. This does not mean the clinic is open now.`;
  renderClinicResults();
  renderPreview();
  persistIfOptedIn();
}

function downloadPng() {
  const canvas = $('card-canvas');
  if (!canvas) return;
  try {
    drawEmergencyCard(canvas, currentFields(), {pixelRatio: Math.min(2, window.devicePixelRatio || 1)});
    canvas.toBlob(blob => {
      if (!blob) {
        setStatus('The image could not be created in this browser.');
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = PNG_FILENAME;
      link.rel = 'noopener';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus('PNG downloaded. The file stays on this device.');
    }, 'image/png');
  } catch {
    setStatus('The image could not be created in this browser.');
  }
}

function eraseCard() {
  setFields(emptyFields());
  state.selectedId = '';
  if ($('save-on-device')) $('save-on-device').checked = false;
  try { clearSavedCard(localStorage); } catch { /* Ignore storage errors. */ }
  if ($('clinic-choice-status')) $('clinic-choice-status').textContent = '';
  renderClinicResults();
  renderPreview();
  setStatus('Details erased from this page and from this device.');
}

function restoreSavedCard() {
  let saved = null;
  try { saved = loadSavedCard(localStorage); } catch { saved = null; }
  if (!saved) return;
  setFields(saved);
  if ($('save-on-device')) $('save-on-device').checked = true;
  setStatus('Loaded the card saved on this device.');
}

async function loadClinics() {
  try {
    const response = await fetch('/data/clinics.json');
    if (!response.ok) throw new Error('clinics');
    const doc = await response.json();
    state.clinics = Array.isArray(doc.clinics) ? doc.clinics : [];
  } catch {
    state.clinics = [];
  }
  renderClinicResults();
}

function bind() {
  for (const id of FIELD_IDS) {
    $(id)?.addEventListener('input', event => {
      growTextarea(event.currentTarget);
      if (['clinicName', 'clinicPhone', 'clinicAddress', 'clinicNotes'].includes(id)) state.selectedId = '';
      renderPreview();
      persistIfOptedIn();
    });
  }
  $('clinic-state')?.addEventListener('change', renderClinicResults);
  $('clinic-query')?.addEventListener('input', renderClinicResults);
  $('print-card')?.addEventListener('click', () => window.print());
  $('download-card')?.addEventListener('click', downloadPng);
  $('erase-card')?.addEventListener('click', eraseCard);
  $('save-on-device')?.addEventListener('change', () => {
    if ($('save-on-device').checked) persistIfOptedIn();
    else {
      try { clearSavedCard(localStorage); } catch { /* Ignore storage errors. */ }
      setStatus('Saving on this device is off. Any previously saved copy was erased.');
    }
  });
}

restoreSavedCard();
growAllTextareas();
renderPreview();
bind();
loadClinics();
if (fieldsAreEmpty(currentFields()) && !$('card-status')?.textContent) {
  setStatus('Details stay in this browser unless you choose to save them on this device.');
}
