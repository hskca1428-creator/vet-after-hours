import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {
  CALL_AHEAD_REMINDER,
  CARD_CREDIT,
  PNG_FILENAME,
  STORAGE_KEY,
  cardModel,
  cardPlainText,
  cardSections,
  clearSavedCard,
  clinicCaveats,
  clinicPickerDetails,
  emptyFields,
  fieldsAreEmpty,
  filterClinics,
  loadSavedCard,
  readFields,
  saveCard,
  wrapText,
} from '../public/pet-emergency-card-core.js';

const {clinics} = JSON.parse(readFileSync(new URL('../public/data/clinics.json', import.meta.url)));

function memoryStorage(initial = {}) {
  const data = {...initial};
  return {
    getItem: key => (Object.hasOwn(data, key) ? data[key] : null),
    setItem: (key, value) => { data[key] = String(value); },
    removeItem: key => { delete data[key]; },
    data,
  };
}

test('card text keeps long notes and required helpline copy', () => {
  const longMedical = 'Needs daily tablets for a fictional heart murmur, plus a verylongunbrokentoken '.repeat(8).trim();
  const fields = readFields({
    petName: 'Miso Sample',
    species: 'Cat',
    breed: 'Domestic shorthair',
    medical: longMedical,
    ownerName: 'Alex Example',
    ownerPhone: '0400 000 000',
    clinicName: 'Sample After Hours',
    clinicNotes: 'Existing clients only. Call before travelling.',
  });
  const text = cardPlainText(fields);
  assert.match(text, /Miso Sample/);
  assert.match(text, /Alex Example/);
  assert.equal(text.includes(longMedical), true);
  assert.match(text, /Animal Poisons Helpline: 1300 869 738/);
  assert.match(text, /24\/7 paid service/);
  assert.equal(text.includes(CALL_AHEAD_REMINDER), true);
  assert.equal(text.split(CALL_AHEAD_REMINDER).length - 1, 1);
  assert.equal(text.includes(CARD_CREDIT), true);
  assert.equal(text.includes('open now'), true);
  assert.doesNotMatch(text, /\$\d/);
  assert.ok(text.indexOf('Sample After Hours') < text.indexOf(longMedical));
  assert.ok(text.indexOf('1300 869 738') < text.indexOf(longMedical));
  const model = cardModel(fields);
  assert.equal(model.petName, 'Miso Sample');
  assert.equal(model.petRows.find(row => row.label === 'Medical notes').value, longMedical);
  assert.equal(model.clinicNotes.includes(CALL_AHEAD_REMINDER), false);
  const sections = cardSections(fields);
  assert.equal(sections[0].heading, 'After-hours clinic');
  assert.equal(sections[1].rows.find(row => row.label === 'Medical notes').value, longMedical);
});

test('wrapText keeps every character and splits long tokens', () => {
  const source = 'Alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu';
  const lines = wrapText(source, 12, value => value.length);
  assert.equal(lines.join(' ').replace(/\s+/g, ' ').trim(), source);
  const unbroken = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const pieces = wrapText(unbroken, 8, value => value.length);
  assert.equal(pieces.join(''), unbroken);
  assert.ok(pieces.every(piece => piece.length <= 8));
  const multiline = 'Line one\nLine two is longer than the width';
  const wrapped = wrapText(multiline, 10, value => value.length);
  assert.equal(wrapped.join('').includes('Lineone'), false);
  assert.equal(wrapped.join(' ').includes('Line one'), true);
  assert.equal(wrapped.join(' ').includes('Line two'), true);
});

test('clinic picker filters by state and suburb or name and carries caveats', () => {
  const kensington = clinics.find(clinic => clinic.id === 'advanced-kensington');
  const barker = clinics.find(clinic => clinic.id === 'mount-barker-veterinary-clinic-emergency');
  const riverland = clinics.find(clinic => clinic.id === 'riverland-veterinary-practice-berri');
  assert.ok(kensington && barker && riverland);
  const vic = filterClinics(clinics, {state: 'VIC', query: 'kensington'});
  assert.ok(vic.some(clinic => clinic.id === 'advanced-kensington'));
  assert.ok(vic.every(clinic => clinic.state === 'VIC'));
  const named = filterClinics(clinics, {query: 'Mount Barker Veterinary'});
  assert.ok(named.some(clinic => clinic.id === 'mount-barker-veterinary-clinic-emergency'));
  const details = clinicPickerDetails(barker);
  assert.equal(details.clinicName, barker.name);
  assert.match(details.clinicPhone, /08 /);
  assert.match(details.clinicAddress, /Mount Barker/);
  assert.match(details.clinicNotes, /Existing clients only/);
  assert.match(details.clinicNotes, /regular clients only|Not overnight cover/);
  assert.doesNotMatch(details.clinicNotes, /Published 24-hour hospital/);
  assert.equal(details.clinicNotes.includes(CALL_AHEAD_REMINDER), false);
  assert.match(clinicCaveats(barker).join(' '), /Existing clients only/);
  const riverlandDetails = clinicPickerDetails(riverland);
  assert.match(riverlandDetails.clinicNotes, /VetTriage/);
  const kensingtonDetails = clinicPickerDetails(kensington);
  assert.equal(kensingtonDetails.clinicPhone, '03 9092 0400');
  assert.match(kensingtonDetails.clinicNotes, /24-hour emergency hospital/);
  assert.doesNotMatch(kensingtonDetails.clinicNotes, /Published 24-hour hospital/);
  assert.doesNotMatch(kensingtonDetails.clinicNotes, /Existing clients only/);
  assert.equal(kensingtonDetails.clinicNotes.includes(CALL_AHEAD_REMINDER), false);
});

test('saved cards stay in local storage and can be erased', () => {
  const storage = memoryStorage();
  assert.equal(loadSavedCard(storage), null);
  const fields = readFields({petName: 'Miso Sample', ownerPhone: '0400 000 000'});
  saveCard(storage, fields);
  assert.equal(storage.data[STORAGE_KEY].includes('Miso Sample'), true);
  assert.deepEqual(loadSavedCard(storage).petName, 'Miso Sample');
  clearSavedCard(storage);
  assert.equal(loadSavedCard(storage), null);
  assert.equal(fieldsAreEmpty(emptyFields()), true);
  assert.equal(PNG_FILENAME, 'pet-emergency-card.png');
});

test('user input is treated as text, including markup-like characters', () => {
  const fields = readFields({petName: '<img src=x onerror=alert(1)>', medical: 'Fish & chips <script>'});
  const text = cardPlainText(fields);
  assert.equal(text.includes('<img src=x onerror=alert(1)>'), true);
  assert.equal(text.includes('Fish & chips <script>'), true);
  const client = readFileSync(new URL('../public/pet-emergency-card.js', import.meta.url), 'utf8');
  assert.match(client, /textContent/);
  assert.doesNotMatch(client, /innerHTML/);
  assert.doesNotMatch(client, /location\.(search|hash|href)\s*=/);
  assert.doesNotMatch(client, /URLSearchParams/);
});
