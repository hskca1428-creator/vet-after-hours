const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];

export const CLIENTS_ONLY_LABEL = 'Existing clients only';

const SERVICE_LABELS = {
  hospital_24h: 'Published 24-hour hospital',
  after_hours: 'After-hours service',
  after_hours_on_call: 'After-hours & on-call',
  after_hours_rotating: 'Call-first service',
  after_hours_limited: 'Limited after-hours service',
};

const PUBLIC_NOTES = {
  'ballarat-pet-farm': 'Call and press 1 for the treatment location. After midnight, callers are directed to Geelong or Melbourne.',
  'central-bendigo': 'No on-call service on Sunday nights due to staffing shortages. You may be referred to a Melbourne clinic. Call to arrange on-call care.',
  'family-vet-centre-wodonga': 'After 10pm, urgent cases are directed to Lake Road Veterinary Clinic in Wagga Wagga, NSW.',
  'traralgon-veterinary-centre': 'The clinic says it may refer you to another emergency centre when it is at capacity. That centre is not named on the page.',
  'moe-veterinary-centre': 'No separate after-hours number is published. Call the clinic.',
  'gvg-after-hours-pathway': 'Call the nearest GVG clinic and press 1 for pets or 2 for livestock or equine. Companion-animal after-hours runs from Leongatha and/or Wonthaggi. New or inactive companion-animal clients may be charged a telehealth fee. Active clients are not charged for the initial phone consultation. Clinics are not staffed on site 24/7.',
  'murray-river-animal-hospital-wodonga': 'Local vets are on call until 10pm, on a roster shared with Fur Life Albury. After 10pm the page does not name a Victorian 24-hour hospital. Do not arrive after hours without calling.',
  'veca-norwest': 'VECA’s general practice services will close on 1 December 2026. Our 24/7 emergency and specialist care continues as normal.',
  'veca-campbelltown': 'VECA’s general practice services will close on 1 December 2026. Our 24/7 emergency and specialist care continues as normal.',
  'eastwood-mainst-bairnsdale-pathway': 'Shared roster with Main Street Veterinary Clinic. Confirm which clinic is on duty. Main Street publishes a separate out-of-hours number, (03) 5152 6666.',
  'aec-noosa': 'Walk-in urgent care with set evening and weekend hours. Not overnight cover and not a 24-hour hospital.',
  'baldivis-emergency-vet': 'Published hours conflict: the emergency page lists 6pm–8am, and the site also calls itself a 24-hour hospital. Call to confirm daytime cover.',
  'aec-midland': 'Overnight cover is not confirmed. The hours widget ends at midnight. Call ahead before travelling.',
  'aes-osborne-park': 'Postcode 6017 is inferred from the Osborne Park locality. The clinic page does not print a postcode.',
  'emergency-vet-adelaide-plympton': 'Cannot treat rabbits on site. Weekday hours are 5pm–8am, with 24-hour cover published for Saturday, Sunday and public holidays. It is not a 24-hour hospital on weekdays.',
  'pawprints-afterhours-blackwood': 'The website still shows a closure notice for the Blackwood Christmas Parade on Friday 5 December, which was in 2025. Call to confirm there is no fixed closure.',
  'adelaide-vet-walk-in-clinic-prospect': 'Walk-in urgent care with set evening and weekend hours. Not overnight cover and not a 24-hour hospital. Public-holiday hours may vary: the page lists 1pm–9pm and says to check the clinic profile.',
  'meadows-veterinary-centre-emergency': 'Small-animal emergency cover from 6am to 10pm every day, including for people who are not existing clients. Not overnight cover and not a 24-hour hospital.',
  'mount-barker-veterinary-clinic-emergency': 'On-site emergency care from 6:30am to 10:30pm for regular clients only. Not overnight cover. Outside those hours the clinic refers people to The Austin or SASH.',
  'animal-emergency-service-hobart': 'Temporarily closed to the public from 7am to 4pm, Monday to Friday. Open after hours on weekdays and 24 hours on Saturday and Sunday. Public-holiday hours are not stated. This is the only after-hours clinic listed in Greater Hobart.',
  'arh-canberra': 'The page says the hospital is open 24 hours, and also that the specialist team works 8am–6pm Monday to Friday with the emergency department open all other hours. Call to confirm a weekday daytime emergency will be seen.',
  'aes-canberra': 'Emergency-only. The hospital status banner has read “Critical Patients Only” at times, so a non-critical case may be referred on. The clinic moved to Lyneham on 29 April 2026. The old Gungahlin site is closed.',
  'walk-in-clinic-for-animals-dickson': 'Walk-in urgent care with set evening and weekend hours. Not overnight cover and not a 24-hour hospital. Public-holiday hours are not stated.',
  'capital-veterinary-hospital-phillip': 'After-hours care is for existing clients only. The clinic does not say whether a vet is on site overnight or on call. Weekend hours on its pages do not match.',
  'valley-veterinary-emergency-holder': 'Weekend daytime only: Saturday 1pm–7pm and Sunday 9am–5pm. Not overnight cover. Cats and dogs. Public-holiday hours are not stated.',
  'greater-darwin-after-hours-roster': 'The duty clinic changes each night and the roster is not published. Call (08) 8981 9767 before you travel, and go only to the clinic the call names. This Parap address is the roster’s front door, not a promise that Parap is open. The Ark and Howard Springs Veterinary Clinic are separate services and are not on this roster.',
  'the-ark-animal-hospital-yarrawonga': 'Own on-call service, not the shared Darwin roster. After hours, call 0407 391 543 or the clinic. A vet meets you at the clinic if urgent care is needed. Not a staffed overnight hospital.',
  'howard-springs-veterinary-clinic': 'Own after-hours service, not the shared Darwin roster. After-hours number 0428 810 596. The page says you are seen at the Howard Springs clinic you are accustomed to visiting. It does not say the service is limited to existing clients.',
};

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
}

export function formatDisplayDate(iso) {
  if (!iso || typeof iso !== 'string') return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return '';
  const month = MONTHS[Number(match[2]) - 1];
  const day = Number(match[3]);
  if (!month || day < 1 || day > 31) return '';
  return `${day} ${month} ${match[1]}`;
}

export function hoursClarifiedLabel(iso) {
  const pretty = formatDisplayDate(iso);
  return pretty ? `Hours clarified ${pretty}` : '';
}

export function reviewMeta(c) {
  const date = formatDisplayDate(c.source_checked_on);
  const hours = hoursClarifiedLabel(c.hours_updated_on);
  const base = date ? `Website reviewed ${date}` : 'Website reviewed';
  return hours ? `${base} · ${hours}` : base;
}

export function formatPhone(phone) {
  const digits = String(phone ?? '');
  if (digits.startsWith('1300') || digits.startsWith('1800')) return digits.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3');
  return digits.replace(/(\d{2})(\d{4})(\d{4})/, '$1 $2 $3');
}

export function schemaTelephone(phone) {
  const digits = String(phone ?? '');
  if (/^0\d{9}$/.test(digits)) return `+61${digits.slice(1)}`;
  if (/^1[38]00\d{6}$/.test(digits)) return `+61${digits}`;
  return '';
}

export function formatAddress(c) {
  const postcode = c.postcode ? ` ${c.postcode}` : '';
  const state = c.state || '';
  return `${c.address}, ${c.suburb}${state ? ` ${state}` : ''}${postcode}`;
}

export function serviceLabel(c) {
  if (SERVICE_LABELS[c.service_type]) return SERVICE_LABELS[c.service_type];
  const type = String(c.service_type || '');
  if (type.includes('on_call') || type === 'on_call') return SERVICE_LABELS.after_hours_on_call;
  if (type.includes('rotating') || type === 'rotating') return SERVICE_LABELS.after_hours_rotating;
  if (type.includes('limited')) return SERVICE_LABELS.after_hours_limited;
  if (type.includes('24')) return SERVICE_LABELS.hospital_24h;
  return SERVICE_LABELS.after_hours;
}

export function clientsOnlyLabel(c) {
  return c.existing_clients_only === true ? CLIENTS_ONLY_LABEL : '';
}

export function badgeHtml(c) {
  const reviewed = c.verification_status === 'website_checked';
  const type = reviewed ? serviceLabel(c) : 'Call to confirm';
  const service = `<span class="badge${reviewed ? '' : ' review'}">${escapeHtml(type)}</span>`;
  const clients = clientsOnlyLabel(c);
  const extra = clients ? `<span class="badge clients-only">${escapeHtml(clients)}</span>` : '';
  return `<span class="badge-row">${service}${extra}</span>`;
}

export function publicNote(c) {
  return PUBLIC_NOTES[c.id] || '';
}

export function hoursHtml(c) {
  if (c.hours_lines?.length) return `<ul class="hours">${c.hours_lines.map(line => `<li>${escapeHtml(line)}</li>`).join('')}</ul>`;
  const text = c.public_hours || c.published_hours_summary;
  return text ? `<p class="hours">${escapeHtml(text)}</p>` : '';
}
