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

export function friendlyServiceLabel(clinic) {
  const labels = {
    hospital_24h: '24-hour emergency hospital',
    after_hours: 'After-hours clinic',
    after_hours_on_call: 'After-hours and on-call',
    after_hours_rotating: 'Call first to arrange care',
    after_hours_limited: 'Limited after-hours service',
  };
  if (labels[clinic?.service_type]) return labels[clinic.service_type];
  return serviceLabel(clinic || {}).replace(/^Published\s+/i, '');
}

export function clinicCaveats(clinic) {
  const caveats = [];
  if (clinic?.existing_clients_only === true) caveats.push('Existing clients only.');
  const note = publicNote(clinic || {});
  if (note) caveats.push(note);
  const type = clinic ? friendlyServiceLabel(clinic) : '';
  if (type) caveats.push(`${type}.`);
  return caveats;
}

export function cardClinicNotes(notes) {
  return sanitiseText(notes).replaceAll(CALL_AHEAD_REMINDER, ' ').replace(/\s+/g, ' ').trim();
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

export function cardModel(fields) {
  const data = readFields(fields);
  const petBits = [data.species, data.breed, data.age, data.weight].filter(Boolean);
  return {
    petName: data.petName || 'Your pet',
    clinicName: data.clinicName,
    clinicPhone: data.clinicPhone,
    clinicAddress: data.clinicAddress,
    clinicNotes: cardClinicNotes(data.clinicNotes),
    helplinePhone: ANIMAL_POISONS_PHONE,
    helplineLabel: 'Animal Poisons Helpline',
    helplineNote: '24/7 paid service',
    petRows: [
      row('Details', petBits.join(' · ')),
      row('Microchip', data.microchip),
      row('Medical notes', data.medical),
    ].filter(item => item.value),
    contactRows: [
      row('Owner', joinContact(data.ownerName, data.ownerPhone)),
      row('Backup contact', data.backupContact),
      row('Regular vet', joinContact(data.regularVet, data.regularVetPhone)),
      row('Pet insurance', data.insurance),
    ].filter(item => item.value),
    reminder: CALL_AHEAD_REMINDER,
    credit: CARD_CREDIT,
  };
}

export function cardSections(fields) {
  const model = cardModel(fields);
  return [
    {heading: 'After-hours clinic', rows: [
      row('Clinic', model.clinicName),
      row('After-hours phone', model.clinicPhone),
      row('Address', model.clinicAddress),
      row('Clinic notes', model.clinicNotes),
    ]},
    {heading: 'Pet', rows: model.petRows},
    {heading: 'Owner and contacts', rows: model.contactRows},
  ].map(section => ({...section, rows: section.rows.filter(item => item.value)}));
}

export function cardPlainText(fields) {
  const model = cardModel(fields);
  const lines = ['Pet emergency card', model.petName];
  if (model.clinicName || model.clinicPhone || model.clinicAddress || model.clinicNotes) {
    lines.push('', 'After-hours clinic');
    if (model.clinicName) lines.push(model.clinicName);
    if (model.clinicPhone) lines.push(model.clinicPhone);
    if (model.clinicAddress) lines.push(model.clinicAddress);
    if (model.clinicNotes) lines.push(model.clinicNotes);
  }
  lines.push('', `${model.helplineLabel}: ${model.helplinePhone}`, model.helplineNote);
  for (const [heading, rows] of [['Pet', model.petRows], ['Owner and contacts', model.contactRows]]) {
    if (!rows.length) continue;
    lines.push('', heading);
    for (const item of rows) lines.push(`${item.label}: ${item.value}`);
  }
  lines.push('', model.reminder, model.credit);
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
  const model = cardModel(fields);
  const width = 1080;
  const pad = 64;
  const inner = width - pad * 2;
  const blocks = [];
  let y = pad;

  ctx.font = '700 18px Arial, Helvetica, sans-serif';
  blocks.push({type: 'kicker', text: 'PET EMERGENCY CARD', x: pad, y, size: 18, weight: '700'});
  y += 34;

  ctx.font = '700 48px Arial, Helvetica, sans-serif';
  for (const line of wrapText(model.petName, inner, value => ctx.measureText(value).width)) {
    blocks.push({type: 'title', text: line, x: pad, y, size: 48, weight: '700'});
    y += 56;
  }
  y += 22;

  const urgentTop = y;
  y += 18;
  const hasClinic = Boolean(model.clinicName || model.clinicPhone || model.clinicAddress || model.clinicNotes);
  if (hasClinic) {
    blocks.push({type: 'heading', text: 'After-hours clinic', x: pad, y, size: 22, weight: '700'});
    y += 32;
    if (model.clinicName) {
      ctx.font = '700 26px Arial, Helvetica, sans-serif';
      for (const line of wrapText(model.clinicName, inner, value => ctx.measureText(value).width)) {
        blocks.push({type: 'value', text: line, x: pad, y, size: 26, weight: '700'});
        y += 34;
      }
    }
    if (model.clinicPhone) {
      blocks.push({type: 'phone', text: model.clinicPhone, x: pad, y, size: 44, weight: '700'});
      y += 56;
    }
    if (model.clinicAddress) {
      ctx.font = '400 22px Arial, Helvetica, sans-serif';
      for (const line of wrapText(model.clinicAddress, inner, value => ctx.measureText(value).width)) {
        blocks.push({type: 'value', text: line, x: pad, y, size: 22, weight: '400'});
        y += 30;
      }
    }
    if (model.clinicNotes) {
      ctx.font = '400 20px Arial, Helvetica, sans-serif';
      for (const line of wrapText(model.clinicNotes, inner, value => ctx.measureText(value).width)) {
        blocks.push({type: 'muted', text: line, x: pad, y, size: 20, weight: '400'});
        y += 28;
      }
    }
    y += 12;
  }

  blocks.push({type: 'heading', text: model.helplineLabel, x: pad, y, size: 22, weight: '700'});
  y += 32;
  blocks.push({type: 'phone', text: model.helplinePhone, x: pad, y, size: 44, weight: '700'});
  y += 54;
  blocks.push({type: 'muted', text: model.helplineNote, x: pad, y, size: 20, weight: '400'});
  y += 28;
  const urgentBottom = y + 16;
  y += 28;

  for (const [heading, rows] of [['Pet', model.petRows], ['Owner and contacts', model.contactRows]]) {
    if (!rows.length) continue;
    blocks.push({type: 'heading', text: heading, x: pad, y, size: 22, weight: '700'});
    y += 32;
    for (const item of rows) {
      blocks.push({type: 'label', text: item.label, x: pad, y, size: 18, weight: '700'});
      y += 26;
      ctx.font = '400 24px Arial, Helvetica, sans-serif';
      for (const line of wrapText(item.value, inner, value => ctx.measureText(value).width)) {
        blocks.push({type: 'value', text: line, x: pad, y, size: 24, weight: '400'});
        y += 32;
      }
      y += 8;
    }
    y += 8;
  }

  ctx.font = '400 20px Arial, Helvetica, sans-serif';
  for (const line of wrapText(model.reminder, inner, value => ctx.measureText(value).width)) {
    blocks.push({type: 'muted', text: line, x: pad, y, size: 20, weight: '400'});
    y += 28;
  }
  y += 10;
  blocks.push({type: 'credit', text: model.credit, x: pad, y, size: 18, weight: '400'});
  y += 36;

  return {width, height: Math.max(720, Math.ceil(y + pad)), pad, blocks, urgentTop, urgentBottom};
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function paintCard(ctx, layout) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, layout.width, layout.height);
  ctx.fillStyle = '#124e46';
  ctx.fillRect(0, 0, layout.width, 18);
  ctx.strokeStyle = '#124e46';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, layout.width - 6, layout.height - 6);
  ctx.fillRect(3, 3, layout.width - 6, 18);
  if (layout.urgentTop != null && layout.urgentBottom != null) {
    const boxX = layout.pad - 18;
    const boxY = layout.urgentTop;
    const boxW = layout.width - boxX * 2;
    const boxH = layout.urgentBottom - layout.urgentTop;
    ctx.fillStyle = '#f4f7f1';
    ctx.strokeStyle = '#d7e2d2';
    ctx.lineWidth = 2;
    roundRect(ctx, boxX, boxY, boxW, boxH, 16);
    ctx.fill();
    ctx.stroke();
  }

  for (const block of layout.blocks) {
    if (block.type === 'title' || block.type === 'heading' || block.type === 'phone' || block.type === 'kicker') ctx.fillStyle = '#124e46';
    else if (block.type === 'label' || block.type === 'muted' || block.type === 'credit') ctx.fillStyle = '#596b65';
    else ctx.fillStyle = '#173b36';
    ctx.font = `${block.weight || '400'} ${block.size}px Arial, Helvetica, sans-serif`;
    ctx.fillText(block.text, block.x, block.y + block.size);
  }
}
