import {callNumber, formatAddress, formatPhone, publicNote, serviceLabel} from './present.js';

export const STORAGE_KEY = 'vah-pet-emergency-card';
export const TOOL_PATH = '/tools/pet-emergency-card';
export const ANIMAL_POISONS_PHONE = '1300 869 738';
export const ANIMAL_POISONS_TEL = '1300869738';
export const CALL_AHEAD_REMINDER = 'Call the clinic before travelling. Published details do not mean a clinic is open now or can accept your pet.';
export const HELPLINE_NOTE = 'Animal Poisons Helpline: 1300 869 738. A 24/7 paid service.';
export const CARD_CREDIT = 'vetafterhours.au';
export const PNG_FILENAME = 'pet-emergency-card.png';
export const STATE_OPTIONS = [
  {code: '', label: 'All listed states and territories'},
  {code: 'VIC', label: 'Victoria'},
  {code: 'NSW', label: 'New South Wales'},
  {code: 'QLD', label: 'Queensland'},
  {code: 'WA', label: 'Western Australia'},
  {code: 'SA', label: 'South Australia'},
  {code: 'TAS', label: 'Tasmania'},
  {code: 'ACT', label: 'Australian Capital Territory'},
  {code: 'NT', label: 'Northern Territory'},
];

export const FIELD_IDS = [
  'petName',
  'species',
  'breed',
  'age',
  'weight',
  'microchip',
  'medical',
  'ownerName',
  'ownerPhone',
  'backupContact',
  'regularVet',
  'regularVetPhone',
  'insurance',
  'clinicName',
  'clinicPhone',
  'clinicAddress',
  'clinicNotes',
];

export function emptyFields() {
  return Object.fromEntries(FIELD_IDS.map(id => [id, '']));
}

export function sanitiseText(value) {
  return String(value ?? '').replace(/\r\n/g, '\n').replace(/\u0000/g, '');
}

export function readFields(source) {
  const fields = emptyFields();
  if (!source || typeof source !== 'object') return fields;
  for (const id of FIELD_IDS) fields[id] = sanitiseText(source[id]).trim();
  return fields;
}

export function fieldsAreEmpty(fields) {
  return FIELD_IDS.every(id => !sanitiseText(fields?.[id]).trim());
}

export function clinicSearchText(clinic) {
  return [clinic?.name, clinic?.suburb, clinic?.region, clinic?.address, clinic?.postcode, clinic?.state]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

export function filterClinics(clinics, {state = '', query = ''} = {}) {
  const needle = sanitiseText(query).trim().toLowerCase();
  return (Array.isArray(clinics) ? clinics : []).filter(clinic => {
    if (state && clinic.state !== state) return false;
    if (!needle) return true;
    return clinicSearchText(clinic).includes(needle);
  });
}

export function clinicCaveats(clinic) {
  const caveats = [];
  if (clinic?.existing_clients_only === true) caveats.push('Existing clients only.');
  const note = publicNote(clinic || {});
  if (note) caveats.push(note);
  const type = clinic ? serviceLabel(clinic) : '';
  if (type) caveats.push(`${type}.`);
  caveats.push(CALL_AHEAD_REMINDER);
  return caveats;
}

export function clinicPickerDetails(clinic) {
  if (!clinic) {
    return {clinicName: '', clinicPhone: '', clinicAddress: '', clinicNotes: ''};
  }
  return {
    clinicName: sanitiseText(clinic.name).trim(),
    clinicPhone: formatPhone(callNumber(clinic)),
    clinicAddress: formatAddress(clinic),
    clinicNotes: clinicCaveats(clinic).join(' '),
  };
}

export function cardSections(fields) {
  const data = readFields(fields);
  const petBits = [data.species, data.breed, data.age, data.weight].filter(Boolean);
  return [
    {heading: 'Pet', rows: [
      row('Name', data.petName),
      row('Details', petBits.join(' · ')),
      row('Microchip', data.microchip),
      row('Medical notes', data.medical),
    ]},
    {heading: 'Owner and contacts', rows: [
      row('Owner', joinContact(data.ownerName, data.ownerPhone)),
      row('Backup contact', data.backupContact),
      row('Regular vet', joinContact(data.regularVet, data.regularVetPhone)),
      row('Pet insurance', data.insurance),
    ]},
    {heading: 'After-hours clinic', rows: [
      row('Clinic', data.clinicName),
      row('After-hours phone', data.clinicPhone),
      row('Address', data.clinicAddress),
      row('Clinic notes', data.clinicNotes),
    ]},
  ].map(section => ({...section, rows: section.rows.filter(item => item.value)}));
}

export function cardPlainText(fields) {
  const lines = ['Pet emergency card'];
  for (const section of cardSections(fields)) {
    if (!section.rows.length) continue;
    lines.push('', section.heading);
    for (const item of section.rows) lines.push(`${item.label}: ${item.value}`);
  }
  lines.push('', HELPLINE_NOTE, CALL_AHEAD_REMINDER, CARD_CREDIT);
  return lines.join('\n');
}

export function wrapText(text, maxWidth, measure) {
  const source = sanitiseText(text);
  if (!source) return [];
  const widthOf = typeof measure === 'function' ? measure : value => String(value).length;
  const paragraphs = source.split('\n');
  const lines = [];
  for (const paragraph of paragraphs) {
    if (!paragraph) {
      lines.push('');
      continue;
    }
    const words = paragraph.split(/\s+/).filter(Boolean);
    let current = '';
    for (const word of words) {
      const pieces = breakLongWord(word, maxWidth, widthOf);
      for (const piece of pieces) {
        const next = current ? `${current} ${piece}` : piece;
        if (current && widthOf(next) > maxWidth) {
          lines.push(current);
          current = piece;
        } else {
          current = next;
        }
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

export function loadSavedCard(storage) {
  try {
    const raw = storage?.getItem?.(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.saved !== true) return null;
    return readFields(parsed.fields);
  } catch {
    return null;
  }
}

export function saveCard(storage, fields) {
  storage.setItem(STORAGE_KEY, JSON.stringify({saved: true, fields: readFields(fields)}));
}

export function clearSavedCard(storage) {
  storage.removeItem(STORAGE_KEY);
}

export function drawEmergencyCard(canvas, fields, {pixelRatio = 1} = {}) {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available');
  const layout = measureCardLayout(ctx, fields);
  const ratio = Math.max(1, Number(pixelRatio) || 1);
  canvas.width = Math.round(layout.width * ratio);
  canvas.height = Math.round(layout.height * ratio);
  canvas.style.width = `${layout.width}px`;
  canvas.style.height = `${layout.height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  paintCard(ctx, layout);
  return layout;
}

function row(label, value) {
  return {label, value: sanitiseText(value).trim()};
}

function joinContact(name, phone) {
  return [sanitiseText(name).trim(), sanitiseText(phone).trim()].filter(Boolean).join(' · ');
}

function breakLongWord(word, maxWidth, widthOf) {
  if (widthOf(word) <= maxWidth) return [word];
  const pieces = [];
  let current = '';
  for (const char of word) {
    const next = current + char;
    if (current && widthOf(next) > maxWidth) {
      pieces.push(current);
      current = char;
    } else {
      current = next;
    }
  }
  if (current) pieces.push(current);
  return pieces;
}

function measureCardLayout(ctx, fields) {
  const width = 1080;
  const pad = 56;
  const inner = width - pad * 2;
  const blocks = [];
  let y = pad;

  const title = 'Pet emergency card';
  ctx.font = '700 42px Arial, Helvetica, sans-serif';
  blocks.push({type: 'title', text: title, x: pad, y, size: 42});
  y += 58;

  ctx.font = '400 22px Arial, Helvetica, sans-serif';
  const intro = wrapText('Keep this card with your pet’s carrier, on the fridge, or on your phone.', inner, value => ctx.measureText(value).width);
  for (const line of intro) {
    blocks.push({type: 'muted', text: line, x: pad, y, size: 22});
    y += 30;
  }
  y += 12;

  for (const section of cardSections(fields)) {
    if (!section.rows.length) continue;
    ctx.font = '700 26px Arial, Helvetica, sans-serif';
    blocks.push({type: 'heading', text: section.heading, x: pad, y, size: 26});
    y += 40;
    for (const item of section.rows) {
      ctx.font = '700 20px Arial, Helvetica, sans-serif';
      blocks.push({type: 'label', text: item.label, x: pad, y, size: 20});
      y += 28;
      ctx.font = '400 24px Arial, Helvetica, sans-serif';
      const wrapped = wrapText(item.value, inner, value => ctx.measureText(value).width);
      for (const line of wrapped) {
        blocks.push({type: 'value', text: line, x: pad, y, size: 24});
        y += 32;
      }
      y += 10;
    }
    y += 8;
  }

  y += 8;
  ctx.font = '700 22px Arial, Helvetica, sans-serif';
  for (const line of wrapText(HELPLINE_NOTE, inner, value => ctx.measureText(value).width)) {
    blocks.push({type: 'value', text: line, x: pad, y, size: 22});
    y += 30;
  }
  ctx.font = '400 20px Arial, Helvetica, sans-serif';
  for (const line of wrapText(CALL_AHEAD_REMINDER, inner, value => ctx.measureText(value).width)) {
    blocks.push({type: 'muted', text: line, x: pad, y, size: 20});
    y += 28;
  }
  y += 8;
  blocks.push({type: 'credit', text: CARD_CREDIT, x: pad, y, size: 18});
  y += 36;

  return {width, height: Math.max(720, Math.ceil(y + pad - 8)), pad, blocks};
}

function paintCard(ctx, layout) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, layout.width, layout.height);
  ctx.fillStyle = '#124e46';
  ctx.fillRect(0, 0, layout.width, 16);
  ctx.strokeStyle = '#124e46';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, layout.width - 36, layout.height - 36);

  for (const block of layout.blocks) {
    if (block.type === 'title') ctx.fillStyle = '#124e46';
    else if (block.type === 'heading') ctx.fillStyle = '#124e46';
    else if (block.type === 'label') ctx.fillStyle = '#596b65';
    else if (block.type === 'muted' || block.type === 'credit') ctx.fillStyle = '#596b65';
    else ctx.fillStyle = '#173b36';
    const weight = block.type === 'title' || block.type === 'heading' || block.type === 'label' ? '700' : '400';
    ctx.font = `${weight} ${block.size}px Arial, Helvetica, sans-serif`;
    ctx.fillText(block.text, block.x, block.y + block.size);
  }
}
