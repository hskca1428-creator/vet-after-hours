import {
  FIELD_IDS,
  PNG_FILENAME,
  cardModel,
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

function addText(parent, tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = text;
  parent.append(node);
  return node;
}

function addRows(parent, heading, rows) {
  if (!rows.length) return;
  const block = document.createElement('section');
  addText(block, 'h3', '', heading);
  const list = document.createElement('dl');
  for (const row of rows) {
    addText(list, 'dt', '', row.label);
    addText(list, 'dd', '', row.value);
  }
  block.append(list);
  parent.append(block);
}

function renderPreview() {
  const preview = $('card-preview');
  if (!preview) return;
  preview.replaceChildren();
  const model = cardModel(currentFields());
  addText(preview, 'p', 'emergency-card-kicker', 'Pet emergency card');
  const heading = addText(preview, 'h2', '', model.petName);
  heading.id = 'card-preview-title';

  const urgent = document.createElement('div');
  urgent.className = 'emergency-card-urgent';
  if (model.clinicName || model.clinicPhone || model.clinicAddress || model.clinicNotes) {
    addText(urgent, 'p', 'emergency-card-urgent-label', 'After-hours clinic');
    if (model.clinicName) addText(urgent, 'p', 'emergency-card-clinic-name', model.clinicName);
    if (model.clinicPhone) addText(urgent, 'p', 'emergency-card-phone', model.clinicPhone);
    if (model.clinicAddress) addText(urgent, 'p', 'emergency-card-address', model.clinicAddress);
    if (model.clinicNotes) addText(urgent, 'p', 'emergency-card-notes', model.clinicNotes);
  }
  addText(urgent, 'p', 'emergency-card-urgent-label', model.helplineLabel);
  addText(urgent, 'p', 'emergency-card-phone', model.helplinePhone);
  addText(urgent, 'p', 'emergency-card-helpline-note', model.helplineNote);
  preview.append(urgent);

  const hasDetails = model.petRows.length || model.contactRows.length || model.clinicName || model.clinicPhone;
  if (!hasDetails && model.petName === 'Your pet') {
    addText(preview, 'p', 'emergency-card-empty', 'Fill in any details you know. Empty fields stay off the card.');
  }
  addRows(preview, 'Pet', model.petRows);
  addRows(preview, 'Owner and contacts', model.contactRows);
  addText(preview, 'p', 'emergency-card-reminder', model.reminder);
  addText(preview, 'p', 'emergency-card-credit', model.credit);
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
  for (const id of ['print-card', 'print-card-preview', 'print-card-sticky']) {
    $(id)?.addEventListener('click', () => window.print());
  }
  for (const id of ['download-card', 'download-card-preview', 'download-card-sticky']) {
    $(id)?.addEventListener('click', downloadPng);
  }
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
