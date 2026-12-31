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
  'family-vet-centre-wodonga': 'Covers the Wodonga and Albury clinics for existing clients. After 10pm, urgent cases are directed to Lake Road Veterinary Clinic in Wagga Wagga. The address on this listing stays the Wodonga clinic.',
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
  'mount-barker-veterinary-clinic-emergency': 'On-site emergency care from 6:30am to 10:30pm for regular clients. Saturday 2pm-5pm emergency and urgent-care walk-in is open to everyone, including non-clients. Not overnight cover. Overnight, callers are directed to an emergency veterinary centre in Adelaide.',
  'animal-emergency-service-hobart': 'Temporarily closed to the public from 7am to 4pm, Monday to Friday. Open after hours on weekdays and 24 hours on Saturday and Sunday. Public-holiday hours are not stated. This is the only after-hours clinic listed in Greater Hobart.',
  'arh-canberra': 'The page says the hospital is open 24 hours, and also that the specialist team works 8am–6pm Monday to Friday with the emergency department open all other hours. Call to confirm a weekday daytime emergency will be seen.',
  'aes-canberra': 'Emergency-only. The hospital status banner has read “Critical Patients Only” at times, so a non-critical case may be referred on. The clinic moved to Lyneham on 29 April 2026. The old Gungahlin site is closed.',
  'walk-in-clinic-for-animals-dickson': 'Walk-in urgent care with set evening and weekend hours. Not overnight cover and not a 24-hour hospital. Public-holiday hours are not stated.',
  'capital-veterinary-hospital-phillip': 'After-hours care is for existing clients only. The clinic does not say whether a vet is on site overnight or on call. Weekend hours on its pages do not match.',
  'valley-veterinary-emergency-holder': 'Weekend daytime only: Saturday 1pm–7pm and Sunday 9am–5pm. Not overnight cover. Cats and dogs. Public-holiday hours are not stated.',
  'greater-darwin-after-hours-roster': 'The duty clinic changes each night and the roster is not published. Call (08) 8981 9767 before you travel, and go only to the clinic the call names. This Parap address is the roster’s front door, not a promise that Parap is open. The Ark and Howard Springs Veterinary Clinic are separate services and are not on this roster.',
  'the-ark-animal-hospital-yarrawonga': 'Own on-call service, not the shared Darwin roster. After hours, call 0407 391 543 or the clinic. A vet meets you at the clinic if urgent care is needed. Not a staffed overnight hospital.',
  'howard-springs-veterinary-clinic': 'Own after-hours service, not the shared Darwin roster. After-hours number 0428 810 596. The page says you are seen at the Howard Springs clinic you are accustomed to visiting. It does not say the service is limited to existing clients.',
  'aes-north-coast-bangalow': 'Published hours conflict: the hours widget is not a full week of 24-hour cover, and the page also says open 24 hours, 7 days. Call to confirm before travelling.',
  'moruya-veterinary-hospital': 'On call 7am–9pm, 7 days. Overnight on-call ended in November 2026. Older 24/7 wording is still on the page.',
  'arh-wollongong': 'Published after-hours hours are Monday–Friday 6pm–7am and 24 hours Saturday and Sunday. A third-party listing gives a different weekday cut-off. Call to confirm. Open 24 hours on 26 January.',
  'lorn-veterinary-hospital': 'Extended GP hours until 10pm Monday to Thursday. Not open overnight, weekends or public holidays. The 10pm finish comes from a 2024 news report and the clinic’s Facebook post.',
  'cowra-veterinary-centre': 'After-hours cover is until 10pm, and some weekends the service is unavailable. Not overnight.',
  'coffs-district-combined-emergency-service': 'The duty clinic rotates and the roster is not published. Call 02 6699 3356 before you travel, and go only to the clinic the call names. This Coffs Harbour address is the roster’s front door, not a promise that this clinic is on duty. Blue & White Veterinary Clinic is a separate on-call service.',
  'blue-white-veterinary-clinic-coffs-harbour': 'Own on-call service, not the Coffs District combined roster. Call and listen to the recorded message for the after-hours mobile number.',
  'port-macquarie-shared-after-hours-east-port-vet': 'The duty clinic rotates and the roster is not published. Four Port Macquarie clinics share after-hours cover, with VetChat triage. Call (02) 6583 5677 before you travel and go only to the clinic the call names. This Gordon Street address is East Port, not a promise that East Port is on duty.',
  'grafton-veterinary-clinic': 'After-hours calls go to VetChat first (a fee applies) and are passed to a clinic vet if needed. Call before you travel.',
  'orana-veterinary-service-dubbo': 'This is an on-call after-hours number, not a staffed overnight hospital. Call before you travel.',
  'stewart-street-veterinary-hospital-bathurst': 'Call the after-hours number. An older copy of the page said a vet was on call 24 hours a day; treat that wording as unconfirmed.',
  'wagga-wagga-veterinary-hospital': 'The page describes a 24/7 emergency service without saying a vet is awake on site. Treat this as on call, not a staffed overnight hospital. Lake Road Veterinary Hospital is the published 24-hour hospital in Wagga Wagga.',
  'rspca-broken-hill-veterinary-hospital': 'Times are in Broken Hill (Central time), 30 minutes behind Sydney. Call the after-hours number. Daytime hours are not overnight cover.',
  'summer-street-vet-clinic-orange': 'After-hours care is for current clients only.',
  'blayney-veterinary-hospital': 'After-hours care is for the clinic’s clients only.',
  'dalby-district-vet-services': 'After-hours calls are answered first by a Vetriage nurse team, which then contacts the on-call vet. This is on call, not a staffed overnight hospital.',
  'uq-vets-gatton': 'Emergency service for small pets and wildlife, 7am to 10pm every day. New emergencies are not accepted after 10pm. Not a large-animal emergency service. Another clinic’s page calls UQ VETS available 24/7; this listing uses UQ’s own hours.',
  'warwick-vet-clinic': '24-hour emergency care is the after-hours mobile 0408 716 305. The number on this listing, 07 4661 1105, is the daytime clinic number. This is on call, not a staffed overnight hospital.',
  'warwick-town-and-country-vets': 'The page says an after-hours vet is available all hours. The footnote on that claim is not explained. Call before you travel.',
  'nanango-veterinary-surgery': 'After-hours emergencies use the mobile 0437 309 509. The number on this listing, 07 4163 1611, is the daytime clinic number. This is on call, not a staffed overnight hospital.',
  'gympie-veterinary-services': 'The site says 24/7 on-call. It does not say a vet is awake on site, and it does not say calls go to a triage line. Not a staffed overnight hospital.',
  'bundaberg-emergency-animal-hospital': 'Published hours conflict: the site says 24-hour emergency care and also 24/7 on-call, and the contact-page hours table is incomplete. Listed as an after-hours emergency hospital until the hours are confirmed. Call before travelling.',
  'capricorn-vet-surgery-rockhampton': 'A vet is on call on 0428 227 838. The number on this listing, 07 4927 3688, is the daytime clinic number. Allenstown is inferred from the street; the site says 23 Gladstone Road, Rockhampton.',
  'quality-veterinary-care-centre-yeppoon': 'Call first. A rostered vet answers. The page says 24 hours a day, but it does not confirm a vet is on site overnight, so this is listed as on call rather than a 24-hour hospital.',
  'valley-vet-surgery-mackay': 'On call every night, based at the Marian surgery. The Marian address and a separate after-hours number are not published. This listing uses the Mackay clinic number. Call before you travel.',
  'bowen-veterinary-clinic': 'The clinic site is script-rendered, so the street address comes from directory listings. Call 07 4786 4864 before you travel.',
  'jcu-vet-townsville': 'Emergency and critical care is 24/7 for dogs and cats, including snake, tick and cane toad treatment. No large-animal or horse emergency service is published.',
  'emergency-vets-247-cairns': 'Staffed 24-hour hospital for dogs, cats and exotic pets. The page says it is not an on-call service.',
  'tableland-veterinary-service-atherton': 'After-hours contact is through a VetChat partnership on the clinic number. The page does not say a vet attends in person. Treat this as on call, not a staffed hospital.',
  'tableland-veterinary-service-malanda': 'After-hours contact is through a VetChat partnership on the clinic number. The page does not say a vet attends in person. Treat this as on call, not a staffed hospital.',
  'charters-towers-combined-after-hours-service': 'The duty clinic alternates every second weekend and the roster is not published. Weekend cover is Friday 5pm to Monday 8am. Call 07 4754 7400 or Gold City Vets on 07 4787 4949 and go only to the clinic the call names. This Gill Street address is not a promise that Charters Towers Veterinary Service is on duty. Weeknight cover is not published.',
  'mount-isa-veterinary-surgery': 'The page says 24-hour emergency services and does not say whether a vet is on site or on call. Listed as on call. Call before you travel.',
  'aaa-vet-clinic-mount-isa': 'After-hours emergencies use the mobile 0428 433 220. The number on this listing, 07 4743 3220, is the daytime clinic number.',
  'tropical-vets-north-shore-townsville': 'Clinic-run on-call service. The group says some cases may be referred to a specialist or a 24-hour facility. Not a staffed hospital.',
  'tropical-vets-ayr': 'Clinic-run on-call service. The group says some cases may be referred to a specialist or a 24-hour facility. Not a staffed hospital.',
  'tropical-vets-ingham': 'Clinic-run on-call service. The group says some cases may be referred to a specialist or a 24-hour facility. Not a staffed hospital.',
  'tropical-vets-innisfail': 'Clinic-run on-call service. The group says some cases may be referred to a specialist or a 24-hour facility. Not a staffed hospital.',
  'tropical-vets-tully': 'Clinic-run on-call service. The group says some cases may be referred to a specialist or a 24-hour facility. Not a staffed hospital. Mission Beach after-hours calls are directed here.',
  'tropical-vets-atherton': 'Clinic-run on-call service, separate from Tableland Veterinary Service Atherton. The group says some cases may be referred to a specialist or a 24-hour facility. Not a staffed hospital.',
  'bunbury-vet-clinic': 'Weeknight on-call only. From Saturday 12pm to Monday 7:45am the clinic sends callers to WAVES in Success, Perth. A $100 phone connection fee applies on the weeknight line. Not a staffed overnight hospital.',
  'blair-street-vet-hospital-bunbury': 'After-hours care is for existing Blair Street Veterinary Hospital clients only. The after-hours number is a mobile.',
  'treendale-pet-medical': '24-hour emergency service for regular clients only. Call the clinic for the current on-call number. The vet is on call, not a staffed night hospital. The suburb on this listing is Australind; Treendale is in the street line.',
  'eaton-pet-vet': 'After-hours care on two out of every three weekends and selected weeknights. If unavailable, callers are directed elsewhere. Not guaranteed overnight.',
  'geovet-busselton': 'On-call vet and nurse return to the clinic outside consulting hours. Not a staffed overnight hospital, and not part of the weekend shared roster of the other Busselton practices.',
  'busselton-vet-hospital': 'Call and press 1. Weekends are a shared roster with Vasse Vets and Dunsborough Veterinary Hospital. Staffing is an on-call vet, not a night-staffed hospital.',
  'vasse-vets': 'The home page says a vet is on call 24/7. The site looks dated, and the street address comes from directory listings. Weekends are a shared roster with Busselton Vet Hospital and Dunsborough Veterinary Hospital.',
  'dunsborough-vet-hospital': 'Weeknight calls go first to an external vet-nurse triage service. Weekends are a shared roster with Vasse Vets and Busselton Vet Hospital. The street address comes from directory listings.',
  'margaret-river-vet-hospital': 'After-hours emergencies only until 10pm. Nothing is published after 10pm. Not a 24-hour hospital.',
  'southern-forests-vet-manjimup': 'The emergency line is monitored 24/7. The page does not say a vet attends the clinic overnight. On call, not a staffed hospital.',
  'southern-forests-vet-bridgetown': 'The emergency line is monitored 24/7. Same group as Manjimup. The page does not say a vet attends overnight.',
  'albany-veterinary-hospital': 'The site calls itself a 24/7 emergency hospital and does not say whether staff are on site overnight. Listed as on call, not a 24-hour hospital. Call ahead to confirm.',
  'mt-barker-veterinary-hospital': 'An on-call veterinarian is available 24/7 on a mobile. Not a staffed overnight hospital.',
  'kojonup-katanning-vets': 'After hours on a mobile shared by the Katanning and Kojonup clinics. Opening hours were not readable. This listing uses the Katanning address.',
  'swans-veterinary-services-esperance': 'The page publishes a 24-hour service for in-clinic and on-farm emergencies. It does not say a vet is awake on site, so this is listed as on call.',
  'the-animal-hospital-kalgoorlie': 'Emergencies only until 8pm. Nothing is published after 8pm. Not overnight cover.',
  'heartlands-vet-hospital-york': '24-hour emergency service on an after-hours mobile, from the York hospital. On call, not a staffed overnight hospital.',
  'wheatbelt-vet-service-wongan-hills': 'After-hours line when available. If unavailable, callers are referred on. Not a guaranteed overnight service.',
  'pat-and-chat-merredin': 'Limited after-hours service. The street address comes from a Shire listing; the practice pages show a PO Box. Call ahead to confirm the service is running.',
  'midwest-vet-centre-geraldton': '24/7 emergency calls are answered by the clinic’s own staff. This is on call, not a staffed overnight hospital. The nearest published 24-hour hospital is in Perth.',
  'coral-coast-vets-carnarvon': 'After hours the clinic number is diverted to a VetCheck 24/7 triage service. The page does not say a vet attends in person. Charges may apply.',
  'south-hedland-vet-hospital': 'After-hours service is a mobile, with extra fees. On call, not a staffed overnight hospital.',
  'broome-veterinary-hospital': 'After hours the clinic number’s recorded message gives the on-call vet’s number. Not a staffed overnight hospital.',
  'kimberley-vet-centre-kununurra': 'Call ahead to confirm after-hours availability. The clinic’s own website did not load. This wording comes from a directory mirror of its profile.',
  'roseworthy-veterinary-hospital': 'Small-animal emergency care is open 24/7. The Large Animal Hospital, including its after-hours service, is closed from 5pm Wednesday 23 December 2026 to 9am Monday 4 January 2027. Always phone 08 8313 1999 before travelling. This is the only published 24-hour hospital outside Adelaide.',
  'barossa-veterinary-service-nuriootpa': 'After hours and weekends, call and press 1 for a genuine emergency. A minimum call-out fee of $300 applies. The same number covers the Tanunda and Kapunda clinics. On call, not a staffed overnight hospital. The street number is published as both 31-33 and 29 Railway Terrace.',
  'riverland-veterinary-practice-berri': 'The older About page says 24-hour emergency. This is on call, not a staffed overnight hospital.',
  'murray-bridge-veterinary-clinic': 'A local emergency vet until 8pm, then referral to Adelaide hospitals. Not overnight cover.',
  'gambier-vets-mount-gambier': 'On-call vet available 24 hours on the clinic number. Not a staffed overnight hospital.',
  'south-east-vets-mount-gambier': 'Call before you come in. On call, not a staffed overnight hospital.',
  'naracoorte-penola-veterinary-centres': 'On call for the Naracoorte and Penola clinics. Not a staffed overnight hospital.',
  'millicent-kingston-veterinary-clinic': 'A vet is on call in Millicent and Kingston every night, weekend and public holiday. Not a staffed overnight hospital.',
  'bordertown-veterinary-clinic': 'Evenings and weekends only at this clinic. From 10:30pm to 6am, callers are referred to the Naracoorte after-hours line. Not overnight cover in Bordertown.',
  'lincoln-veterinary-centre-port-lincoln': 'Vets on call 24 hours. Call the clinic and the answering service refers you to the rostered vet. Extra charges apply. Emergencies only. Not a staffed overnight hospital.',
  'vets-on-eyre-port-lincoln': 'On call 24 hours for emergencies only. Not a staffed overnight hospital.',
  'kangaroo-island-veterinary-clinic': 'The only vet on Kangaroo Island. A vet and a nurse are on call. Phone first.',
  'seaside-vet-surgery-wallaroo': 'After-hours emergencies use the clinic number. On call, not a staffed overnight hospital.',
  'vet-2-you-port-vincent': 'On-call vet for emergencies only, including farm and in-home visits. Not a staffed overnight hospital.',
  'whyalla-veterinary-clinic': 'After-hours emergencies on 0419 806 392 until 10pm, then VetChat or SASH. Not overnight cover. Port Pirie and Port Augusta have no verified after-hours vet. Whyalla is about 165 km by road from Port Pirie.',
  'animal-emergency-hospital-launceston': 'Open Friday 5pm to Monday 8am, and on public holidays from 5pm the evening before until 8am the day after. Not open Monday to Thursday nights. Not a 24-hour hospital.',
  'animal-medical-centre-launceston': 'Existing clients only. On call, not a staffed 24-hour hospital. The street number is not published: the clinic site gives Charles Street only.',
  'mowbray-veterinary-clinic': 'Weeknights start with a triage service, then an on-call vet. Not a walk-in, and not a 24-hour hospital. Weekends and public holidays are referred to Animal Emergency Hospital Launceston.',
  'longford-northern-midlands-veterinary-services': 'On call, not a staffed 24-hour hospital. Call ahead to confirm small-animal availability and whether non-clients are seen.',
  'meander-valley-veterinary-service-deloraine': 'The page says a 24-hour emergency service is available and does not give an after-hours number. On call, not a staffed 24-hour hospital. Call ahead before travelling.',
  'wynyard-veterinary-clinic': 'On call for existing clients only. Not a staffed 24-hour hospital.',
  'town-and-country-veterinary-service-somerset': 'After hours by arrangement for existing clients only. Call ahead before travelling. On call, not a staffed 24-hour hospital.',
  'ulverstone-veterinary-clinic': 'After-hours emergencies on 0418 141 525. On call, not a staffed 24-hour hospital.',
  'forth-valley-vet-clinic-turners-beach': 'After hours, the clinic number is directed to an after-hours service. On call, not a staffed 24-hour hospital. Call to confirm before travelling.',
  'smithton-veterinary-service': '24/7 tele-triage and on call. Not a staffed 24-hour hospital.',
  'alice-veterinary-centre': 'A 24-hour emergency line. The page does not say a vet is on site overnight. On call, not a staffed 24-hour hospital.',
  'katherine-veterinary-clinic': 'A 24-hour emergency line. The page does not say a vet is on site overnight. On call, not a staffed 24-hour hospital.',
  'katherine-vet-care-centre': 'After-hours emergencies on 0427 395 322. On call, not a staffed 24-hour hospital.',
  'barkly-veterinary-practice-tennant-creek': 'Call ahead to confirm after-hours availability. The 24/7 wording is from the practice’s Facebook page, and no clinic website was found. On call, not a staffed 24-hour hospital.',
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
  const curated = PUBLIC_NOTES[c.id] || '';
  const ahead = typeof c.call_ahead_note === 'string' ? c.call_ahead_note.trim() : '';
  if (!ahead) return curated;
  if (!curated) return ahead;
  if (curated.includes(ahead)) return curated;
  return `${curated} ${ahead}`;
}

/** The number a caller should use after hours, when it differs from the daytime clinic phone. */
export function callNumber(clinic) {
  return clinic?.after_hours_phone || clinic?.phone;
}

export function afterHoursPhoneHtml(clinic) {
  if (!clinic?.after_hours_phone || clinic.after_hours_phone === clinic.phone) return '';
  const afterHours = formatPhone(clinic.after_hours_phone);
  const clinicPhone = formatPhone(clinic.phone);
  return `<p class="notice">After hours, call <a href="tel:${escapeHtml(clinic.after_hours_phone)}">${escapeHtml(afterHours)}</a>. The clinic number is <a href="tel:${escapeHtml(clinic.phone)}">${escapeHtml(clinicPhone)}</a>.</p>`;
}

export function hoursHtml(c) {
  if (c.hours_lines?.length) return `<ul class="hours">${c.hours_lines.map(line => `<li>${escapeHtml(line)}</li>`).join('')}</ul>`;
  const text = c.public_hours || c.published_hours_summary;
  return text ? `<p class="hours">${escapeHtml(text)}</p>` : '';
}
