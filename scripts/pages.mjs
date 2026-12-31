import {openingHoursFor} from '../public/hours.js';
import {directionsUrl, rankClinics} from '../public/search.js';
import {
  afterHoursPhoneHtml,
  badgeHtml,
  callNumber,
  escapeHtml,
  formatAddress,
  formatPhone,
  hoursHtml,
  publicNote,
  reviewMeta,
  schemaTelephone,
  serviceLabel,
} from '../public/present.js';
import {generateGuidePages, GUIDES_LASTMOD, loadGuidesDoc} from './guides.mjs';
import {generateToolPages, TOOL_LASTMOD, TOOL_PATH} from './tools.mjs';

export {openingHoursFor};
export {GUIDES_LASTMOD};
export {TOOL_LASTMOD, TOOL_PATH};

export const SITE = 'https://www.vetafterhours.au';
/** Sitemap lastmod for information.html. The Victorian locality note on that page is still 15 September 2026. */
export const INFORMATION_LASTMOD = '2026-12-30';
/** Google tag for container GTM-MFWLPFSS. Place immediately after the opening <head> on every page. */
export const GOOGLE_TAG = `<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MFWLPFSS"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>`;
/** AdSense site-level script. Place after the Google tag on every page. No ad units. */
export const ADSENSE_TAG = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4457298080311655"
     crossorigin="anonymous"></script>`;

export const AREA_REDIRECTS = [
  {source: '/areas/warragul', destination: '/areas/gippsland'},
  {source: '/vic', destination: '/states/vic'},
  {source: '/nsw', destination: '/states/nsw'},
  {source: '/qld', destination: '/states/qld'},
  {source: '/wa', destination: '/states/wa'},
  {source: '/sa', destination: '/states/sa'},
  {source: '/tas', destination: '/states/tas'},
  {source: '/act', destination: '/states/act'},
  {source: '/nt', destination: '/states/nt'},
];

const HOME_TITLE = 'Vet After Hours — Find an after-hours vet in Victoria, New South Wales, Queensland, Western Australia, South Australia, Tasmania, Canberra and the Northern Territory';
const HOME_DESCRIPTION = 'Find after-hours veterinary services in Victoria, New South Wales (Greater Sydney and regional NSW), Queensland (South East Queensland and regional Queensland), Western Australia (Greater Perth and regional WA), South Australia (Greater Adelaide and regional SA), Tasmania (Greater Hobart and regional Tasmania), Canberra (including Queanbeyan) and the Northern Territory (Greater Darwin and regional NT). Search your suburb, check published details and call a clinic. Free to use. Not every town is covered.';
const CALLOUT = '<div class="callout"><span class="info-icon" aria-hidden="true">i</span><p><strong>Please call before travelling.</strong> Published hours don’t guarantee a clinic can accept your pet. Confirm availability and the treatment location directly.</p></div>';
const STATE_NAME = {VIC: 'Victoria', NSW: 'New South Wales', QLD: 'Queensland', WA: 'Western Australia', SA: 'South Australia', TAS: 'Tasmania', ACT: 'Australian Capital Territory', NT: 'Northern Territory'};

const VIC_AREAS = [
  {id: 'melbourne', state: 'VIC', region: 'Melbourne', path: '/areas/melbourne', file: 'areas/melbourne.html', nav: 'Melbourne', title: 'Emergency vets in Melbourne — Vet After Hours', h1: 'After-hours vets in Melbourne', description: describeArea, intro: melbourneIntro},
  {id: 'mornington-peninsula', state: 'VIC', region: 'Mornington Peninsula', path: '/areas/mornington-peninsula', file: 'areas/mornington-peninsula.html', nav: 'Mornington Peninsula', title: 'Emergency vet in Mornington — Vet After Hours', h1: 'After-hours vet in Mornington', description: describeArea, intro: morningtonIntro},
  {id: 'yarra-valley', state: 'VIC', region: 'Yarra Valley / Outer East', path: '/areas/yarra-valley', file: 'areas/yarra-valley.html', nav: 'Yarra Valley', title: 'After-hours vets in the Yarra Valley — Vet After Hours', h1: 'After-hours vets in the Yarra Valley', description: describeArea, intro: yarraIntro},
  {id: 'geelong', state: 'VIC', region: 'Geelong & Surf Coast', path: '/areas/geelong', file: 'areas/geelong.html', nav: 'Geelong', title: 'Emergency vets in Geelong — Vet After Hours', h1: 'After-hours vets in Geelong', description: describeArea, intro: geelongIntro},
  {id: 'colac', state: 'VIC', region: 'Colac', path: '/areas/colac', file: 'areas/colac.html', nav: 'Colac', title: 'After-hours vets in Colac — Vet After Hours', h1: 'After-hours vets in Colac', description: describeArea, intro: colacIntro},
  {id: 'ballarat', state: 'VIC', region: 'Ballarat', path: '/areas/ballarat', file: 'areas/ballarat.html', nav: 'Ballarat', title: 'After-hours vet in Ballarat — Vet After Hours', h1: 'After-hours vet in Ballarat', description: describeArea, intro: ballaratIntro},
  {id: 'bendigo', state: 'VIC', region: 'Bendigo & Central', path: '/areas/bendigo', file: 'areas/bendigo.html', nav: 'Bendigo', title: 'After-hours vets in Bendigo and central Victoria — Vet After Hours', h1: 'After-hours vets in Bendigo and central Victoria', description: describeArea, intro: bendigoIntro},
  {id: 'hume', state: 'VIC', region: 'Hume / North East', path: '/areas/hume', file: 'areas/hume.html', nav: 'Hume & North East', title: 'After-hours vets in Hume and north-east Victoria — Vet After Hours', h1: 'After-hours vets in Hume and north-east Victoria', description: describeArea, intro: humeIntro},
  {id: 'loddon-mallee', state: 'VIC', region: 'Loddon Mallee / Murray', path: '/areas/loddon-mallee', file: 'areas/loddon-mallee.html', nav: 'Murray & Mallee', title: 'After-hours vets in the Murray and Mallee — Vet After Hours', h1: 'After-hours vets in the Murray and Mallee', description: describeArea, intro: loddonIntro},
  {id: 'wimmera', state: 'VIC', region: 'Wimmera & South West', path: '/areas/wimmera', file: 'areas/wimmera.html', nav: 'Wimmera & South West', title: 'After-hours vets in the Wimmera and south-west — Vet After Hours', h1: 'After-hours vets in the Wimmera and south-west', description: describeArea, intro: wimmeraIntro},
  {id: 'gippsland', state: 'VIC', region: 'Gippsland', path: '/areas/gippsland', file: 'areas/gippsland.html', nav: 'Gippsland', title: 'After-hours vets in Gippsland — Vet After Hours', h1: 'After-hours vets in Gippsland', description: describeArea, intro: gippslandIntro},
];

/** Region strings from the Greater Sydney clinic records, in browse order. Slugs come from these names. */
const NSW_REGIONS = [
  'Inner Sydney & Eastern Suburbs',
  'Inner West',
  'North Shore & Northern Beaches',
  'Hills & North West',
  'Western Sydney',
  'South West Sydney',
  'St George & Sutherland',
  'Central Coast',
  'Blue Mountains',
];

/** Region strings from the regional NSW clinic records, outside Greater Sydney. Slugs come from these names. */
const NSW_REGIONAL_REGIONS = [
  'Newcastle & Lake Macquarie',
  'Maitland & Hunter Valley',
  'Illawarra',
  'Shoalhaven & South Coast',
  'Eurobodalla & Bega Valley',
  'Southern Highlands',
  'Goulburn & Southern Tablelands',
  'Snowy Monaro',
  'Northern Rivers',
  'Coffs Coast',
  'Port Macquarie & Hastings',
  'Macleay Valley',
  'Manning & Great Lakes',
  'Clarence Valley',
  'Tamworth & New England',
  'Orange & Central West',
  'Mudgee & Gulgong',
  'Dubbo & Orana',
  'Wagga Wagga & Riverina',
  'Griffith & Murrumbidgee',
  'Broken Hill & Far West',
];

/** Region strings from the South East Queensland clinic records, in browse order. Slugs come from these names. */
const QLD_REGIONS = [
  'Brisbane North & Moreton Bay',
  'Brisbane South, Logan & Redlands',
  'Brisbane West & Ipswich',
  'Gold Coast',
  'Sunshine Coast',
];

/** Region strings from the regional Queensland clinic records, outside South East Queensland. Slugs come from these names. */
const QLD_REGIONAL_REGIONS = [
  'Toowoomba & Darling Downs',
  'Lockyer Valley & Gatton',
  'Warwick & Southern Downs',
  'Kilcoy & Somerset',
  'South Burnett',
  'Gympie & Cooloola',
  'Bundaberg & Burnett',
  'Rockhampton & Capricorn Coast',
  'Gladstone & Calliope',
  'Central Highlands (Emerald)',
  'Mackay',
  'Bowen & Whitsundays',
  'Townsville',
  'Burdekin (Ayr)',
  'Hinchinbrook & Cassowary Coast',
  'Cairns',
  'Atherton Tablelands',
  'Charters Towers',
  'Mount Isa & North West',
  'Longreach & Central West',
];

/** Region strings from the Greater Perth clinic records, in browse order. Slugs come from these names. */
const WA_REGIONS = [
  'Perth North & Joondalup',
  'Perth Inner & North-Central',
  'Perth South & Fremantle',
  'Perth South East & Hills',
  'Perth North East & Swan',
  'Rockingham & Kwinana',
  'Peel & Mandurah',
];

/** Region strings from the regional Western Australia clinic records, outside Greater Perth. Slugs come from these names. */
const WA_REGIONAL_REGIONS = [
  'Bunbury & Geographe',
  'Busselton & Dunsborough',
  'Margaret River & Augusta',
  'Manjimup & Southern Forests',
  'Albany & Great Southern',
  'Mount Barker & Plantagenet',
  'Katanning & Kojonup',
  'Esperance',
  'Kalgoorlie-Boulder & Goldfields',
  'Avon Valley (York & Toodyay)',
  'Wheatbelt (Wongan Hills & Jurien Bay)',
  'Merredin & Central Wheatbelt',
  'Geraldton & Mid West',
  'Carnarvon & Gascoyne',
  'Port Hedland & Pilbara',
  'Broome & Kimberley',
];

/** Region strings from the Greater Adelaide clinic records, in browse order. Slugs come from these names. */
const SA_REGIONS = [
  'Adelaide Central & East',
  'Adelaide West',
  'Adelaide South',
  'Adelaide Hills',
];

/** Region strings from the regional South Australia clinic records, outside Greater Adelaide. Slugs come from these names. */
const SA_REGIONAL_REGIONS = [
  'Barossa & Light',
  'Riverland',
  'Murray Bridge & Murraylands',
  'Mount Gambier & Lower South East',
  'Naracoorte & Penola',
  'Millicent & Kingston SE',
  'Bordertown & Tatiara',
  'Port Lincoln & Lower Eyre Peninsula',
  'Kangaroo Island',
  'Wallaroo & Copper Coast',
  'Port Vincent & Southern Yorke Peninsula',
  'Whyalla & Upper Spencer Gulf',
];

/** Region strings from the Greater Hobart clinic records. Slugs come from these names. */
const TAS_REGIONS = ['Greater Hobart'];

/** Region strings from the regional Tasmania clinic records, outside Greater Hobart. Slugs come from these names. */
const TAS_REGIONAL_REGIONS = [
  'Launceston & Tamar',
  'Longford & Northern Midlands',
  'Deloraine & Meander Valley',
  'Burnie, Wynyard & Somerset',
  'Ulverstone & Central Coast',
  'Smithton & Circular Head',
];

const ACT_REGIONS = ['Canberra North & East', 'Canberra South & Woden'];

/** Region strings from the Greater Darwin clinic records, in browse order. Slugs come from these names. */
const NT_REGIONS = ['Darwin & Northern Suburbs', 'Palmerston', 'Litchfield & Howard Springs'];

/** Region strings from the regional Northern Territory clinic records, outside Greater Darwin. Slugs come from these names. */
const NT_REGIONAL_REGIONS = [
  'Alice Springs & Central Australia',
  'Katherine & Big Rivers',
  'Tennant Creek & Barkly',
];

const STATES = [
  {id: 'vic', code: 'VIC', path: '/states/vic', file: 'states/vic.html', nav: 'Victoria', title: 'After-hours vets in Victoria — Vet After Hours', h1: 'After-hours vets in Victoria', intro: vicStateIntro},
  {id: 'nsw', code: 'NSW', path: '/states/nsw', file: 'states/nsw.html', nav: 'New South Wales', title: 'After-hours vets in New South Wales — Vet After Hours', h1: 'After-hours vets in New South Wales', intro: nswStateIntro},
  {id: 'qld', code: 'QLD', path: '/states/qld', file: 'states/qld.html', nav: 'Queensland', title: 'After-hours vets in Queensland — Vet After Hours', h1: 'After-hours vets in Queensland', intro: qldStateIntro},
  {id: 'wa', code: 'WA', path: '/states/wa', file: 'states/wa.html', nav: 'Western Australia', title: 'After-hours vets in Western Australia — Vet After Hours', h1: 'After-hours vets in Western Australia', intro: waStateIntro},
  {id: 'sa', code: 'SA', path: '/states/sa', file: 'states/sa.html', nav: 'South Australia', title: 'After-hours vets in South Australia — Vet After Hours', h1: 'After-hours vets in South Australia', intro: saStateIntro},
  {id: 'tas', code: 'TAS', path: '/states/tas', file: 'states/tas.html', nav: 'Tasmania', title: 'After-hours vets in Tasmania — Vet After Hours', h1: 'After-hours vets in Tasmania', intro: tasStateIntro},
  {id: 'act', code: 'ACT', path: '/states/act', file: 'states/act.html', nav: 'Canberra, ACT', title: 'After-hours vets in Canberra, ACT — Vet After Hours', h1: 'After-hours vets in Canberra, ACT', intro: actStateIntro},
  {id: 'nt', code: 'NT', path: '/states/nt', file: 'states/nt.html', nav: 'Northern Territory', title: 'After-hours vets in the Northern Territory — Vet After Hours', h1: 'After-hours vets in the Northern Territory', intro: ntStateIntro},
];

const TWENTY_FOUR = {
  path: '/24-hour-emergency-vets',
  file: '24-hour-emergency-vets.html',
  nav: '24-hour emergency vets',
  title: '24-hour emergency vets in Victoria, New South Wales, Queensland, Greater Perth, South Australia and Canberra — Vet After Hours',
  h1: '24-hour emergency vets in Victoria, New South Wales, Queensland, Greater Perth, South Australia and Canberra',
};

function areaSlug(region) {
  return region.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function regionAreaDefinitions(regions, stateCode, intro) {
  return regions.map(region => {
    const id = areaSlug(region);
    return {
      id,
      state: stateCode,
      region,
      path: `/areas/${id}`,
      file: `areas/${id}.html`,
      nav: region,
      title: `After-hours vets in ${region}, ${stateCode} — Vet After Hours`,
      h1: `After-hours vets in ${region}`,
      description: describeArea,
      intro,
    };
  });
}

function nswAreaDefinitions() {
  return [
    ...regionAreaDefinitions(NSW_REGIONS, 'NSW', nswIntro),
    ...regionAreaDefinitions(NSW_REGIONAL_REGIONS, 'NSW', nswRegionalIntro),
  ];
}

function qldAreaDefinitions() {
  return [
    ...regionAreaDefinitions(QLD_REGIONS, 'QLD', qldIntro),
    ...regionAreaDefinitions(QLD_REGIONAL_REGIONS, 'QLD', qldRegionalIntro),
  ];
}

function waAreaDefinitions() {
  return [
    ...regionAreaDefinitions(WA_REGIONS, 'WA', waIntro),
    ...regionAreaDefinitions(WA_REGIONAL_REGIONS, 'WA', waRegionalIntro),
  ];
}

function saAreaDefinitions() {
  return [
    ...regionAreaDefinitions(SA_REGIONS, 'SA', saIntro),
    ...regionAreaDefinitions(SA_REGIONAL_REGIONS, 'SA', saRegionalIntro),
  ];
}

function tasAreaDefinitions() {
  return [
    ...regionAreaDefinitions(TAS_REGIONS, 'TAS', tasIntro),
    ...regionAreaDefinitions(TAS_REGIONAL_REGIONS, 'TAS', tasRegionalIntro),
  ];
}

function actAreaDefinitions() {
  return regionAreaDefinitions(ACT_REGIONS, 'ACT', actIntro);
}

function ntAreaDefinitions() {
  return [
    ...regionAreaDefinitions(NT_REGIONS, 'NT', ntIntro),
    ...regionAreaDefinitions(NT_REGIONAL_REGIONS, 'NT', ntRegionalIntro),
  ];
}

function allAreaDefs() {
  const areas = [...VIC_AREAS, ...nswAreaDefinitions(), ...qldAreaDefinitions(), ...waAreaDefinitions(), ...saAreaDefinitions(), ...tasAreaDefinitions(), ...actAreaDefinitions(), ...ntAreaDefinitions()];
  const ids = areas.map(area => area.id);
  if (new Set(ids).size !== ids.length) throw new Error(`Area slug collision: ${ids.join(', ')}`);
  return areas;
}

export function clinicLastmod(clinic) {
  const dates = [clinic.source_checked_on, clinic.hours_updated_on].filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d || ''));
  if (!dates.length) throw new Error(`No review date for ${clinic.id}`);
  return dates.sort().at(-1);
}

export function generateSite({clinics, indexHtml}) {
  if (!Array.isArray(clinics) || !clinics.length) throw new Error('No clinic records');
  for (const clinic of clinics) {
    if (typeof clinic.existing_clients_only !== 'boolean') throw new Error(`existing_clients_only missing on ${clinic.id}`);
    if (!clinic.region) throw new Error(`region missing on ${clinic.id}`);
    if (!clinic.state || !STATE_NAME[clinic.state]) throw new Error(`state missing on ${clinic.id}`);
    if (!clinic.timezone) throw new Error(`timezone missing on ${clinic.id}`);
    if (!clinic.locality_coordinates || typeof clinic.locality_coordinates.lat !== 'number' || typeof clinic.locality_coordinates.lon !== 'number') {
      throw new Error(`coordinates missing on ${clinic.id}`);
    }
  }
  const areas = allAreaDefs().map(area => {
    const list = sortClinics(clinics.filter(clinic => clinic.region === area.region && clinic.state === area.state));
    if (!list.length) throw new Error(`Area ${area.id} has no clinics`);
    return {...area, clinics: list, clinicIds: list.map(clinic => clinic.id)};
  });
  const assigned = areas.flatMap(area => area.clinicIds);
  if (new Set(assigned).size !== assigned.length) throw new Error('A clinic is listed in more than one area');
  const missing = clinics.filter(clinic => !assigned.includes(clinic.id)).map(clinic => clinic.id);
  if (missing.length) throw new Error(`Clinics missing an area page: ${missing.join(', ')}`);

  const states = STATES.map(state => {
    const list = sortClinics(clinics.filter(clinic => clinic.state === state.code));
    const stateAreas = areas.filter(area => area.state === state.code);
    if (!list.length || !stateAreas.length) throw new Error(`State ${state.id} has no clinics`);
    return {...state, clinics: list, areas: stateAreas};
  });

  const twentyFour = sortClinics(clinics.filter(clinic => clinic.service_type === 'hospital_24h'));
  const guidesDoc = loadGuidesDoc();
  const guidePages = generateGuidePages(guidesDoc, {pageShell, crumbs, jsonLdHelpers: {canonicalUrl, breadcrumbNode}});
  const toolPages = generateToolPages({pageShell, crumbs, jsonLdHelpers: {canonicalUrl, breadcrumbNode}});
  const pages = [
    ...states.map(state => statePage(state)),
    ...areas.map(area => areaPage(area, areas)),
    twentyFourPage(twentyFour, areas),
    ...sortClinics(clinics).map(clinic => clinicPage(clinic, areas)),
    ...guidePages,
    ...toolPages,
  ];
  const entries = [
    {path: '/', lastmod: maxDate(clinics.map(clinicLastmod))},
    {path: '/information', lastmod: INFORMATION_LASTMOD},
    ...pages.map(page => ({path: page.path, lastmod: page.lastmod})),
  ];
  return {
    areas: areas.map(area => ({id: area.id, state: area.state, path: area.path, nav: area.nav, region: area.region, clinicIds: [...area.clinicIds]})),
    states: states.map(state => ({id: state.id, path: state.path, nav: state.nav})),
    pages,
    entries,
    indexHtml: prerenderHomepage(indexHtml, clinics, areas),
    notFoundHtml: notFoundPage(areas),
    sitemap: sitemapXml(entries),
  };
}

function nswIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const hospitals = list.filter(c => c.service_type === 'hospital_24h');
  const others = list.filter(c => c.service_type !== 'hospital_24h');
  const lead = `<p>Greater Sydney listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  if (hospitals.length && !others.length) {
    return `${lead}<p>${hospitals.length === 1 ? 'This clinic publishes' : 'These clinics publish'} round-the-clock emergency care. Call before travelling. This is not every clinic in the area. Regional New South Wales listings are on the other New South Wales area pages, and not every town is covered.</p>`;
  }
  if (!hospitals.length) {
    return `${lead}<p>${list.length === 1 ? 'This listing is' : 'These listings are'} not a published 24-hour hospital. Call before travelling and confirm where to go. Published 24-hour hospitals in Victoria, New South Wales, Queensland, Greater Perth, Greater Adelaide, Roseworthy and Canberra are on the <a href="${TWENTY_FOUR.path}">24-hour emergency vets</a> page.</p>`;
  }
  return `${lead}<p>${escapeHtml(joinAnd(hospitals.map(c => c.name)))} ${hospitals.length === 1 ? 'publishes' : 'publish'} round-the-clock emergency care. ${escapeHtml(joinAnd(others.map(c => c.name)))} ${others.length === 1 ? 'is listed' : 'are listed'} from published after-hours hours, not as a 24-hour hospital. Call before travelling.</p>`;
}

function nswRegionalIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const hospitals = list.filter(c => c.service_type === 'hospital_24h');
  const rotating = list.filter(c => c.service_type === 'after_hours_rotating');
  const limited = list.filter(c => c.service_type === 'after_hours_limited');
  const others = list.filter(c => !['hospital_24h', 'after_hours_rotating', 'after_hours_limited'].includes(c.service_type));
  const lead = `<p>Regional New South Wales listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  if (hospitals.length) bits.push(`${escapeHtml(joinAnd(hospitals.map(c => c.name)))} ${hospitals.length === 1 ? 'publishes' : 'publish'} round-the-clock emergency care.`);
  if (rotating.length) bits.push(`${escapeHtml(joinAnd(rotating.map(c => c.name)))} ${rotating.length === 1 ? 'is one rotating roster' : 'are rotating rosters'}, not a separate pin for each clinic. The roster is not published. Call first and go only to the clinic the call names. This directory does not include a directions link for that listing.`);
  if (limited.length) bits.push(`${escapeHtml(joinAnd(limited.map(c => `${c.name} in ${c.suburb}`)))} ${limited.length === 1 ? 'is a limited after-hours service, not a published 24-hour hospital.' : 'are limited after-hours services, not published 24-hour hospitals.'}`);
  if (others.length) bits.push(`${escapeHtml(joinAnd(others.map(c => c.name)))} ${others.length === 1 ? 'is listed' : 'are listed'} from published after-hours or on-call hours, not as a 24-hour hospital.`);
  const bangalow = list.find(c => c.id === 'aes-north-coast-bangalow');
  if (bangalow) bits.push(`${escapeHtml(bangalow.name)} publishes conflicting hours: the hours widget is not a full week of 24-hour cover, and the page also says open 24 hours, 7 days. Call to confirm before travelling.`);
  const moruya = list.find(c => c.id === 'moruya-veterinary-hospital');
  if (moruya) bits.push(`${escapeHtml(moruya.name)} is on call from 7am to 9pm. Overnight on-call ended in November 2026. Older 24/7 wording is still on the page.`);
  const wollongong = list.find(c => c.id === 'arh-wollongong');
  if (wollongong) bits.push(`${escapeHtml(wollongong.name)} publishes Monday to Friday 6pm–7am and 24 hours on Saturday and Sunday. A third-party listing gives a different weekday cut-off. Call to confirm.`);
  const lorn = list.find(c => c.id === 'lorn-veterinary-hospital');
  if (lorn) bits.push(`${escapeHtml(lorn.name)} publishes extended GP hours until 10pm Monday to Thursday. It is not open overnight.`);
  const cowra = list.find(c => c.id === 'cowra-veterinary-centre');
  if (cowra) bits.push(`${escapeHtml(cowra.name)} is open until 10pm, and some weekends the service is unavailable. It is not overnight cover.`);
  const coffs = list.find(c => c.id === 'coffs-district-combined-emergency-service');
  if (coffs) bits.push('The Coffs District combined roster is published only as a phone link on the Coffs Harbour Veterinary Hospital page (02 6699 3356). Which clinics share it, and the hours, are not published. Blue &amp; White Veterinary Clinic is its own on-call service and is not that roster.');
  const port = list.find(c => c.id === 'port-macquarie-shared-after-hours-east-port-vet');
  if (port) bits.push('East Port Veterinary Hospital says it shares after-hours with three other Port Macquarie clinics and uses VetChat triage. Those clinics and the roster days are not named. Call (02) 6583 5677 and go only to the clinic the call names.');
  const grafton = list.find(c => c.id === 'grafton-veterinary-clinic');
  if (grafton) bits.push(`${escapeHtml(grafton.name)} sends after-hours calls to VetChat first. A fee applies, and a clinic vet is called if needed.`);
  const orana = list.find(c => c.id === 'orana-veterinary-service-dubbo');
  if (orana) bits.push(`${escapeHtml(orana.name)} is on call. It is not a staffed 24-hour hospital.`);
  const stewart = list.find(c => c.id === 'stewart-street-veterinary-hospital-bathurst');
  if (stewart) bits.push(`${escapeHtml(stewart.name)} publishes an after-hours number. An older copy of the page said a vet was on call 24 hours a day. Treat that wording as unconfirmed.`);
  const waggaVet = list.find(c => c.id === 'wagga-wagga-veterinary-hospital');
  if (waggaVet) bits.push(`${escapeHtml(waggaVet.name)} describes a 24/7 emergency service without saying a vet is awake on site, so it is listed as on call. Lake Road Veterinary Hospital is the published 24-hour hospital in Wagga Wagga.`);
  const broken = list.find(c => c.id === 'rspca-broken-hill-veterinary-hospital');
  if (broken) bits.push(`${escapeHtml(broken.name)} keeps Broken Hill time, 30 minutes behind Sydney.`);
  const clients = list.filter(c => c.existing_clients_only);
  if (clients.length) bits.push(`${escapeHtml(joinAnd(clients.map(c => c.name)))} ${clients.length === 1 ? 'is' : 'are'} for existing clients.`);
  bits.push('Call before travelling. This is not every clinic in the area, and it is not every regional town. Greater Sydney listings are on the other New South Wales area pages.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function qldIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const hospitals = list.filter(c => c.service_type === 'hospital_24h');
  const limited = list.filter(c => c.service_type === 'after_hours_limited');
  const others = list.filter(c => c.service_type !== 'hospital_24h' && c.service_type !== 'after_hours_limited');
  const lead = `<p>South East Queensland listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  if (hospitals.length && !others.length && !limited.length) {
    bits.push(`${hospitals.length === 1 ? 'This clinic publishes' : 'These clinics publish'} round-the-clock emergency care.`);
  } else {
    if (hospitals.length) bits.push(`${escapeHtml(joinAnd(hospitals.map(c => c.name)))} ${hospitals.length === 1 ? 'publishes' : 'publish'} round-the-clock emergency care.`);
    if (others.length) bits.push(`${escapeHtml(joinAnd(others.map(c => c.name)))} ${others.length === 1 ? 'is listed' : 'are listed'} from published after-hours hours, not as a 24-hour hospital.`);
    if (limited.length) bits.push(limited.length === 1
      ? `${escapeHtml(limited[0].name)} in ${escapeHtml(limited[0].suburb)} is walk-in urgent care with set evening and weekend hours. It is not overnight cover and it is not a 24-hour hospital.`
      : `${escapeHtml(joinAnd(limited.map(c => `${c.name} in ${c.suburb}`)))} are walk-in urgent care with set evening and weekend hours. They are not overnight cover and they are not 24-hour hospitals.`);
  }
  bits.push('Call before travelling. This is not every clinic in the area. Regional Queensland listings are on the other Queensland area pages.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function qldRegionalIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const hospitals = list.filter(c => c.service_type === 'hospital_24h');
  const rotating = list.filter(c => c.service_type === 'after_hours_rotating');
  const limited = list.filter(c => c.service_type === 'after_hours_limited');
  const others = list.filter(c => !['hospital_24h', 'after_hours_rotating', 'after_hours_limited'].includes(c.service_type));
  const lead = `<p>Regional Queensland listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  if (hospitals.length) bits.push(`${escapeHtml(joinAnd(hospitals.map(c => c.name)))} ${hospitals.length === 1 ? 'publishes' : 'publish'} round-the-clock emergency care.`);
  if (rotating.length) bits.push(`${escapeHtml(joinAnd(rotating.map(c => c.name)))} ${rotating.length === 1 ? 'is one rotating roster' : 'are rotating rosters'}, not a separate pin for each clinic. The roster is not published. Call first and go only to the clinic the call names. This directory does not include a directions link for that listing.`);
  if (limited.length) bits.push(`${escapeHtml(joinAnd(limited.map(c => `${c.name} in ${c.suburb}`)))} ${limited.length === 1 ? 'is a limited after-hours service, not a published 24-hour hospital.' : 'are limited after-hours services, not published 24-hour hospitals.'}`);
  if (others.length) bits.push(`${escapeHtml(joinAnd(others.map(c => c.name)))} ${others.length === 1 ? 'is listed' : 'are listed'} from published after-hours or on-call hours, not as a 24-hour hospital.`);
  const jcu = list.find(c => c.id === 'jcu-vet-townsville');
  if (jcu) bits.push(`${escapeHtml(jcu.name)} is a 24-hour emergency service for dogs and cats, including snake, tick and cane toad treatment. No large-animal or horse emergency service is published.`);
  const cairns = list.find(c => c.id === 'emergency-vets-247-cairns');
  if (cairns) bits.push(`${escapeHtml(cairns.name)} is staffed around the clock for dogs, cats and exotic pets. The page says the hospital is not an on-call service.`);
  const uq = list.find(c => c.id === 'uq-vets-gatton');
  if (uq) bits.push(`${escapeHtml(uq.name)} takes emergencies from 7am to 10pm for small pets and wildlife. It does not take new emergencies after 10pm. Another clinic’s page calls UQ VETS available 24/7; this listing uses UQ’s own hours.`);
  const bundaberg = list.find(c => c.id === 'bundaberg-emergency-animal-hospital');
  if (bundaberg) bits.push(`${escapeHtml(bundaberg.name)} publishes both 24-hour care and 24/7 on-call wording, and the hours table on the contact page is incomplete. Call to confirm before travelling.`);
  const dalby = list.find(c => c.id === 'dalby-district-vet-services');
  if (dalby) bits.push(`${escapeHtml(dalby.name)} sends after-hours calls to a Vetriage nurse team first.`);
  const gympie = list.find(c => c.id === 'gympie-veterinary-services');
  if (gympie) bits.push(`${escapeHtml(gympie.name)} says it is on call 24/7. The page does not say a vet is awake on site.`);
  const tableland = list.filter(c => c.id.startsWith('tableland-veterinary-service'));
  if (tableland.length) bits.push(`${escapeHtml(joinAnd(tableland.map(c => c.name)))} ${tableland.length === 1 ? 'uses' : 'use'} a VetChat partnership for after-hours contact. The pages do not say a vet attends in person.`);
  const charters = list.find(c => c.id === 'charters-towers-combined-after-hours-service');
  if (charters) bits.push('Charters Towers Veterinary Service and Gold City Vet Clinic share weekend on-call, Friday 5pm to Monday 8am, alternating every second weekend. Weeknight cover is not published. Call 07 4754 7400 or 07 4787 4949 and go only to the clinic the call names.');
  const yeppoon = list.find(c => c.id === 'quality-veterinary-care-centre-yeppoon');
  if (yeppoon) bits.push(`${escapeHtml(yeppoon.name)} says a rostered vet answers after hours. It is not confirmed that a vet is on site overnight.`);
  const cq = list.find(c => c.id === 'cq-animal-emergency');
  if (cq) bits.push(`${escapeHtml(cq.name)} is open weeknights 5pm to 8am and 24 hours on weekends and public holidays. It is not a weekday daytime hospital.`);
  const valley = list.find(c => c.id === 'valley-vet-surgery-mackay');
  if (valley) bits.push(`${escapeHtml(valley.name)} is on call from the Marian surgery. That address and a separate after-hours number are not published.`);
  const bowen = list.find(c => c.id === 'bowen-veterinary-clinic');
  if (bowen) bits.push(`${escapeHtml(bowen.name)} has a script-rendered website, so the street address comes from directory listings. Airlie Beach, Cannonvale and Proserpine are not listed.`);
  const calliope = list.find(c => c.id === 'chamberlain-road-veterinary-clinic-calliope');
  if (calliope) bits.push('Gladstone city is not listed. Harbour City Veterinary Surgery sends after-hours calls to a nurse triage line only. Chamberlain Road Veterinary Clinic in Calliope is the published on-call service.');
  const warwick = list.find(c => c.id === 'warwick-vet-clinic');
  if (warwick) bits.push('Warwick Vet Clinic’s after-hours line is the mobile 0408 716 305. Warwick Town &amp; Country Vets says an after-hours vet is available all hours, and the footnote on that claim is not explained.');
  const nanango = list.find(c => c.id === 'nanango-veterinary-surgery');
  if (nanango) bits.push(`${escapeHtml(nanango.name)} uses the after-hours mobile 0437 309 509.`);
  const capricorn = list.find(c => c.id === 'capricorn-vet-surgery-rockhampton');
  if (capricorn) bits.push(`${escapeHtml(capricorn.name)} is on call on 0428 227 838. Allenstown is inferred from the street; the site says Rockhampton.`);
  const aaa = list.find(c => c.id === 'aaa-vet-clinic-mount-isa');
  if (aaa) bits.push(`${escapeHtml(aaa.name)} uses the after-hours mobile 0428 433 220.`);
  const isa = list.find(c => c.id === 'mount-isa-veterinary-surgery');
  if (isa) bits.push(`${escapeHtml(isa.name)} says it offers 24-hour emergency services and does not say whether a vet is on site or on call.`);
  const tropical = list.filter(c => c.id.startsWith('tropical-vets-'));
  if (tropical.length) bits.push(`${escapeHtml(joinAnd(tropical.map(c => c.name)))} ${tropical.length === 1 ? 'is a clinic-run on-call service' : 'are clinic-run on-call services'}. The group says some cases may be referred to a specialist or a 24-hour facility.`);
  bits.push('Call before travelling. This is not every clinic in the area, and it is not every regional town. South East Queensland listings are on the other Queensland area pages.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function waIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const hospitals = list.filter(c => c.service_type === 'hospital_24h');
  const others = list.filter(c => c.service_type !== 'hospital_24h');
  const lead = `<p>Greater Perth listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  if (hospitals.length && !others.length) {
    bits.push(`${hospitals.length === 1 ? 'This clinic publishes' : 'These clinics publish'} round-the-clock emergency care.`);
  } else {
    if (hospitals.length) bits.push(`${escapeHtml(joinAnd(hospitals.map(c => c.name)))} ${hospitals.length === 1 ? 'publishes' : 'publish'} round-the-clock emergency care.`);
    if (others.length) bits.push(`${escapeHtml(joinAnd(others.map(c => c.name)))} ${others.length === 1 ? 'is listed' : 'are listed'} from published after-hours hours, not as a 24-hour hospital.`);
  }
  const baldivis = list.find(c => c.id === 'baldivis-emergency-vet');
  if (baldivis) bits.push(`${escapeHtml(baldivis.name)} publishes conflicting hours: the emergency page lists 6pm–8am, and the site also calls itself a 24-hour hospital. Call to confirm daytime cover.`);
  const midland = list.find(c => c.id === 'aec-midland');
  if (midland) bits.push(`${escapeHtml(midland.name)} is not confirmed overnight. The published hours widget ends at midnight.`);
  const osborne = list.find(c => c.id === 'aes-osborne-park');
  if (osborne) bits.push(`The ${escapeHtml(osborne.name)} page does not print a postcode. 6017 is inferred from the Osborne Park locality.`);
  bits.push('Call before travelling. This is not every clinic in the area. Regional Western Australia listings are on the other Western Australia area pages. Regional Western Australia has no staffed overnight hospital, and distances between towns are long.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function waRegionalIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const limited = list.filter(c => c.service_type === 'after_hours_limited');
  const others = list.filter(c => c.service_type !== 'after_hours_limited');
  const lead = `<p>Regional Western Australia listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  if (limited.length) bits.push(`${escapeHtml(joinAnd(limited.map(c => `${c.name} in ${c.suburb}`)))} ${limited.length === 1 ? 'is a limited after-hours service, not a published 24-hour hospital.' : 'are limited after-hours services, not published 24-hour hospitals.'}`);
  if (others.length) bits.push(`${escapeHtml(joinAnd(others.map(c => c.name)))} ${others.length === 1 ? 'is listed' : 'are listed'} from published after-hours or on-call hours, not as a 24-hour hospital.`);
  const bunbury = list.find(c => c.id === 'bunbury-vet-clinic');
  if (bunbury) bits.push(`${escapeHtml(bunbury.name)} covers weekday nights only, with a $100 phone connection fee, and sends weekend callers to WAVES in Success, Perth.`);
  const eaton = list.find(c => c.id === 'eaton-pet-vet');
  if (eaton) bits.push(`${escapeHtml(eaton.name)} covers two out of every three weekends and selected weeknights. It is not guaranteed on a given night.`);
  const busseltonRoster = list.filter(c => ['busselton-vet-hospital', 'vasse-vets', 'dunsborough-vet-hospital'].includes(c.id));
  if (busseltonRoster.length) bits.push('Busselton Vet Hospital, Vasse Vets and Dunsborough Veterinary Hospital share a weekend roster. Each publishes its own number, so each is its own listing. Dunsborough sends weeknight calls to an external nurse triage service first. Vasse Vets and Dunsborough use street addresses from directory listings.');
  const geovet = list.find(c => c.id === 'geovet-busselton');
  if (geovet) bits.push(`${escapeHtml(geovet.name)} is its own on-call line and is not on that weekend roster.`);
  const margaret = list.find(c => c.id === 'margaret-river-vet-hospital');
  if (margaret) bits.push(`${escapeHtml(margaret.name)} takes emergencies only until 10pm. Nothing is published after 10pm.`);
  const forests = list.filter(c => c.id.startsWith('southern-forests-vet-'));
  if (forests.length) bits.push(`${escapeHtml(joinAnd(forests.map(c => c.name)))} ${forests.length === 1 ? 'publishes' : 'publish'} an emergency line monitored 24/7. The pages do not say a vet attends overnight.`);
  const albany = list.find(c => c.id === 'albany-veterinary-hospital');
  if (albany) bits.push(`${escapeHtml(albany.name)} calls itself a 24/7 emergency hospital and does not say whether staff are on site overnight. It is listed as on call, not a 24-hour hospital.`);
  const barker = list.find(c => c.id === 'mt-barker-veterinary-hospital');
  if (barker) bits.push(`${escapeHtml(barker.name)} is an on-call veterinarian on a mobile, not a staffed overnight hospital.`);
  const kojonup = list.find(c => c.id === 'kojonup-katanning-vets');
  if (kojonup) bits.push(`${escapeHtml(kojonup.name)} uses one after-hours mobile for Katanning and Kojonup. Opening hours were not readable, and this listing uses the Katanning address.`);
  const swans = list.find(c => c.id === 'swans-veterinary-services-esperance');
  if (swans) bits.push(`${escapeHtml(swans.name)} publishes a 24-hour service and does not say a vet is awake on site, so it is listed as on call.`);
  const kalgoorlie = list.find(c => c.id === 'the-animal-hospital-kalgoorlie');
  if (kalgoorlie) bits.push(`${escapeHtml(kalgoorlie.name)} takes emergencies only until 8pm. Nothing is published after 8pm.`);
  const heartlands = list.find(c => c.id === 'heartlands-vet-hospital-york');
  if (heartlands) bits.push(`${escapeHtml(heartlands.name)} is a 24-hour emergency service on an after-hours mobile at the York hospital. It is on call, not a staffed overnight hospital.`);
  const wheatbelt = list.find(c => c.id === 'wheatbelt-vet-service-wongan-hills');
  if (wheatbelt) bits.push(`${escapeHtml(wheatbelt.name)} answers after hours when available and refers callers on when it is not.`);
  const merredin = list.find(c => c.id === 'pat-and-chat-merredin');
  if (merredin) bits.push(`${escapeHtml(merredin.name)} describes a limited after-hours service. The street address comes from a Shire listing; the practice pages show a PO Box.`);
  const geraldton = list.find(c => c.id === 'midwest-vet-centre-geraldton');
  if (geraldton) bits.push(`${escapeHtml(geraldton.name)} answers 24/7 emergency calls with its own staff. It is on call, not a staffed overnight hospital.`);
  const carnarvon = list.find(c => c.id === 'coral-coast-vets-carnarvon');
  if (carnarvon) bits.push(`${escapeHtml(carnarvon.name)} diverts after-hours calls to a VetCheck triage service. The page does not say a vet attends in person.`);
  const hedland = list.find(c => c.id === 'south-hedland-vet-hospital');
  if (hedland) bits.push(`${escapeHtml(hedland.name)} is a mobile after-hours line. Karratha is not listed, because no after-hours number is published.`);
  const broome = list.find(c => c.id === 'broome-veterinary-hospital');
  if (broome) bits.push(`${escapeHtml(broome.name)} gives the on-call vet’s number on a recorded message after hours.`);
  const kimberley = list.find(c => c.id === 'kimberley-vet-centre-kununurra');
  if (kimberley) bits.push(`${escapeHtml(kimberley.name)} in Kununurra: call ahead to confirm after-hours availability. The clinic’s own website did not load, and the wording comes from a directory mirror.`);
  const clients = list.filter(c => c.existing_clients_only);
  if (clients.length) bits.push(`${escapeHtml(joinAnd(clients.map(c => c.name)))} ${clients.length === 1 ? 'is' : 'are'} for existing clients.`);
  bits.push('Call before travelling. This is not every clinic in the area, and it is not every regional town. There is no staffed overnight hospital in regional Western Australia, and distances between towns are long. Greater Perth listings are on the other Western Australia area pages.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function saIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const hospitals = list.filter(c => c.service_type === 'hospital_24h');
  const limited = list.filter(c => c.service_type === 'after_hours_limited');
  const others = list.filter(c => c.service_type !== 'hospital_24h' && c.service_type !== 'after_hours_limited');
  const lead = `<p>Greater Adelaide listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  if (hospitals.length && !others.length && !limited.length) {
    bits.push(`${hospitals.length === 1 ? 'This clinic publishes' : 'These clinics publish'} round-the-clock emergency care.`);
  } else {
    if (hospitals.length) bits.push(`${escapeHtml(joinAnd(hospitals.map(c => c.name)))} ${hospitals.length === 1 ? 'publishes' : 'publish'} round-the-clock emergency care.`);
    if (others.length) bits.push(`${escapeHtml(joinAnd(others.map(c => c.name)))} ${others.length === 1 ? 'is listed' : 'are listed'} from published after-hours hours, not as a 24-hour hospital.`);
    if (limited.length) bits.push(limited.length === 1
      ? `${escapeHtml(limited[0].name)} in ${escapeHtml(limited[0].suburb)} is a limited after-hours service. It is not overnight cover and it is not a 24-hour hospital.`
      : `${escapeHtml(joinAnd(limited.map(c => `${c.name} in ${c.suburb}`)))} are limited after-hours services. They are not overnight cover and they are not 24-hour hospitals.`);
  }
  const eva = list.find(c => c.id === 'emergency-vet-adelaide-plympton');
  if (eva) bits.push(`${escapeHtml(eva.name)} cannot treat rabbits on site.`);
  const pawprints = list.find(c => c.id === 'pawprints-afterhours-blackwood');
  if (pawprints) bits.push(`${escapeHtml(pawprints.name)} publishes round-the-clock care, and the website still shows a stale closure notice for the Blackwood Christmas Parade. Call to confirm there is no fixed closure.`);
  const walkIn = list.find(c => c.id === 'adelaide-vet-walk-in-clinic-prospect');
  if (walkIn) bits.push(`Public-holiday hours at ${escapeHtml(walkIn.name)} vary. The page lists 1pm–9pm and says to check the clinic profile.`);
  const barker = list.find(c => c.id === 'mount-barker-veterinary-clinic-emergency');
  if (barker) bits.push(`${escapeHtml(barker.name)} is for regular clients, except the Saturday 2pm-5pm emergency walk-in, which is open to everyone.`);
  bits.push('Call before travelling. This is not every clinic in the area. Regional South Australia listings are on the other South Australia area pages. Roseworthy Veterinary Hospital is the only published 24-hour hospital outside Adelaide.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function saRegionalIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const hospitals = list.filter(c => c.service_type === 'hospital_24h');
  const limited = list.filter(c => c.service_type === 'after_hours_limited');
  const others = list.filter(c => c.service_type !== 'hospital_24h' && c.service_type !== 'after_hours_limited');
  const lead = `<p>Regional South Australia listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  if (hospitals.length) bits.push(`${escapeHtml(joinAnd(hospitals.map(c => c.name)))} ${hospitals.length === 1 ? 'publishes' : 'publish'} round-the-clock emergency care.`);
  if (limited.length) bits.push(`${escapeHtml(joinAnd(limited.map(c => `${c.name} in ${c.suburb}`)))} ${limited.length === 1 ? 'is a limited after-hours service, not a published 24-hour hospital.' : 'are limited after-hours services, not published 24-hour hospitals.'}`);
  if (others.length) bits.push(`${escapeHtml(joinAnd(others.map(c => c.name)))} ${others.length === 1 ? 'is listed' : 'are listed'} from published after-hours or on-call hours, not as a 24-hour hospital. On call means a vet answers a phone. It does not mean a vet is awake on site.`);
  const roseworthy = list.find(c => c.id === 'roseworthy-veterinary-hospital');
  if (roseworthy) bits.push(`${escapeHtml(roseworthy.name)} is the only published 24-hour hospital outside Adelaide, for small animals. Its Large Animal Hospital, including its after-hours service, is closed from 5pm Wednesday 23 December 2026 to 9am Monday 4 January 2027. The small animal hospital stays open 24/7. Always phone before travelling.`);
  const barossa = list.find(c => c.id === 'barossa-veterinary-service-nuriootpa');
  if (barossa) bits.push(`${escapeHtml(barossa.name)} is on call. Call and press 1. A minimum call-out fee of $300 applies. The same number covers Tanunda and Kapunda.`);
  const riverland = list.find(c => c.id === 'riverland-veterinary-practice-berri');
  if (riverland) bits.push('After-hours access at Riverland Veterinary Practice starts with a VetTriage video consult (a fee) before an on-call vet is arranged. No separate after-hours phone number is published. Call (08) 8582 1222 to confirm before travelling.');
  const murray = list.find(c => c.id === 'murray-bridge-veterinary-clinic');
  if (murray) bits.push(`${escapeHtml(murray.name)} has a local emergency vet until 8pm during daylight saving, then refers callers to Adelaide. The 8pm cut-off is described for daylight saving only. It is not overnight cover.`);
  const southEast = list.find(c => c.id === 'south-east-vets-mount-gambier');
  if (southEast) bits.push(`${escapeHtml(southEast.name)} says emergency services are available outside regular hours. The 24-hour wording is on an older page. Call before arriving.`);
  const naracoorte = list.find(c => c.id === 'naracoorte-penola-veterinary-centres');
  if (naracoorte) bits.push('After hours, call 0428 834 706. Bordertown’s referral page describes that line as small animals only from 10:30pm to 6am. The practice’s own site does not say. Call to confirm for other species.');
  const millicent = list.find(c => c.id === 'millicent-kingston-veterinary-clinic');
  if (millicent) bits.push('A vet is on call in both Millicent and Kingston. Leave a message if the call is not answered. A Robe clinic is listed as coming soon.');
  const bordertown = list.find(c => c.id === 'bordertown-veterinary-clinic');
  if (bordertown) bits.push('Evenings and weekends, call the clinic for the current after-hours number. From 10:30pm to 6am, callers are referred to Naracoorte. Not overnight cover at Bordertown.');
  const lincoln = list.filter(c => c.region === 'Port Lincoln & Lower Eyre Peninsula' && list.includes(c) && c.state === 'SA');
  if (lincoln.length) bits.push('Port Lincoln’s listings are on call, not staffed overnight hospitals. Ceduna and the far west coast are not listed.');
  const kangaroo = list.find(c => c.id === 'kangaroo-island-veterinary-clinic');
  if (kangaroo) bits.push('After-hours care on Kangaroo Island is limited by species, emergency type and vet availability, and the vet may be offsite. Do not travel to the clinic without speaking to the vet first.');
  const seaside = list.find(c => c.id === 'seaside-vet-surgery-wallaroo');
  if (seaside) bits.push('Christmas and New Year at Seaside Vet Surgery: 25 December and 1 January are closed, with Vetcheck telehealth only. From 26 to 28 December a vet is on call from 8am to 8pm.');
  const vet2you = list.find(c => c.id === 'vet-2-you-port-vincent');
  if (vet2you) bits.push('After hours at Vet 2 You, call 0458 730 751.');
  const whyalla = list.find(c => c.id === 'whyalla-veterinary-clinic');
  if (whyalla) bits.push('Whyalla Veterinary Clinic’s after-hours line ends at 10pm. Port Pirie and Port Augusta have no verified after-hours vet. Whyalla is about 165 km by road from Port Pirie. Cover ends at 10pm. Sunday hours conflict between the clinic’s pages. Call before travelling, especially after 10pm.');
  bits.push('Call before travelling. This is not every clinic in the area, and it is not every regional town. Greater Adelaide listings are on the other South Australia area pages.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function tasIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const lead = `<p>Greater Hobart listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  const hobart = list.find(c => c.id === 'animal-emergency-service-hobart');
  if (hobart) {
    bits.push(`${escapeHtml(hobart.name)} publishes after-hours cover from 4pm to 7am Monday to Friday, and 24 hours on Saturday and Sunday. It is temporarily closed to the public from 7am to 4pm Monday to Friday, so it is not listed as a 24-hour hospital.`);
    bits.push('Public-holiday hours are not stated. This is the only after-hours clinic listed in Greater Hobart.');
  }
  bits.push('Call before travelling. This is not every clinic in Greater Hobart. Launceston and the other regional Tasmania listings are on the other Tasmania area pages. The Huon Valley, the Tasman Peninsula and the east coast have no local after-hours vet. Clinics there refer people to this hospital, or they publish no after-hours number.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function tasRegionalIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const lead = `<p>Regional Tasmania listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  bits.push(`${escapeHtml(joinAnd(list.map(c => c.name)))} ${list.length === 1 ? 'is listed' : 'are listed'} from published after-hours or on-call hours, not as a 24-hour hospital. On call means a vet answers a phone. It does not mean a vet is awake on site. There is no staffed 24-hour hospital in regional Tasmania.`);
  const hospital = list.find(c => c.id === 'animal-emergency-hospital-launceston');
  if (hospital) bits.push(`${escapeHtml(hospital.name)} is open from 5pm Friday until 8am Monday, and on public holidays from 5pm the evening before until 8am the day after. It is not open Monday to Thursday nights. It is not a 24-hour hospital. Call ahead, as the hospital asks.`);
  const medical = list.find(c => c.id === 'animal-medical-centre-launceston');
  if (medical) bits.push(`${escapeHtml(medical.name)} is on call for its own clients only. Monday to Thursday nights go through VetChat first. The street number is not published: the clinic site gives Charles Street only.`);
  const mowbray = list.find(c => c.id === 'mowbray-veterinary-clinic');
  if (mowbray) bits.push(`${escapeHtml(mowbray.name)} covers Monday to Thursday nights, starting with a triage service and then an on-call vet. It is not a walk-in. From Friday evening to Monday morning it refers callers to Animal Emergency Hospital Launceston.`);
  if (hospital || medical || mowbray) bits.push('Monday to Thursday nights in Launceston are not covered by the emergency hospital. Non-clients depend on Mowbray Veterinary Clinic or VetChat. Launceston Veterinary Clinic stopped out-of-hours care in February 2024. For non-clients, the overnight fallback is Animal Emergency Service Hobart, about 200 km away.');
  const longford = list.find(c => c.id === 'longford-northern-midlands-veterinary-services');
  if (longford) bits.push(`${escapeHtml(longford.name)} says it offers an emergency after-hours service and gives no further hours. Call ahead to confirm small-animal availability and whether non-clients are seen. The footer shows 24 Marlborough Street and the contact block shows 361 Cressy Road.`);
  const meander = list.find(c => c.id === 'meander-valley-veterinary-service-deloraine');
  if (meander) bits.push(`${escapeHtml(meander.name)} says a 24-hour emergency service is available and does not say which number to call after hours. Call the Deloraine number before travelling. Westbury is the same practice.`);
  const burnie = list.some(c => c.region === 'Burnie, Wynyard & Somerset');
  if (burnie) bits.push('Burnie and Devonport have no open after-hours vet. Wynyard Veterinary Clinic and Town &amp; Country Veterinary Service in Somerset are for existing clients only. Open after-hours care is at Ulverstone Veterinary Clinic and at Forth Valley Vet Clinic in Turners Beach.');
  const ulverstone = list.find(c => c.id === 'ulverstone-veterinary-clinic');
  if (ulverstone) bits.push('Ulverstone Veterinary Clinic publishes an after-hours emergency line, 0418 141 525. Forth Valley Vet Clinic in Turners Beach directs after-hours calls from its clinic number. These are the open options for Devonport. Both are on call, not staffed overnight hospitals.');
  const smithton = list.find(c => c.id === 'smithton-veterinary-service');
  if (smithton) bits.push(`${escapeHtml(smithton.name)} is a 24/7 tele-triage and on-call service, and the only cover listed for Circular Head. It is not a staffed 24-hour hospital.`);
  const clients = list.filter(c => c.existing_clients_only);
  if (clients.length) bits.push(`${escapeHtml(joinAnd(clients.map(c => c.name)))} ${clients.length === 1 ? 'is' : 'are'} for existing clients.`);
  bits.push('Call before travelling. This is not every clinic in the area, and it is not every Tasmanian town. The east coast, the Huon Valley, the West Coast, and King Island and Flinders Island have no verified after-hours vet. Those localities stay in the suburb search. Greater Hobart listings are on the other Tasmania area page.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function actIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const hospitals = list.filter(c => c.service_type === 'hospital_24h');
  const limited = list.filter(c => c.service_type === 'after_hours_limited');
  const onCall = list.filter(c => c.service_type === 'after_hours_on_call');
  const others = list.filter(c => !['hospital_24h', 'after_hours_limited', 'after_hours_on_call'].includes(c.service_type));
  const lead = `<p>Canberra listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  if (hospitals.length) bits.push(`${escapeHtml(joinAnd(hospitals.map(c => c.name)))} ${hospitals.length === 1 ? 'publishes' : 'publish'} round-the-clock emergency care. The page also says the specialist team works 8am to 6pm Monday to Friday and the emergency department is open all other hours. Call to confirm a weekday daytime emergency is seen.`);
  if (others.length) bits.push(`${escapeHtml(joinAnd(others.map(c => c.name)))} ${others.length === 1 ? 'is listed' : 'are listed'} from published after-hours hours, not as a 24-hour hospital.`);
  if (limited.length) bits.push(limited.length === 1
    ? `${escapeHtml(limited[0].name)} in ${escapeHtml(limited[0].suburb)} is a limited after-hours service. It is not overnight cover and it is not a 24-hour hospital.`
    : `${escapeHtml(joinAnd(limited.map(c => `${c.name} in ${c.suburb}`)))} are limited after-hours services. They are not overnight cover and they are not 24-hour hospitals.`);
  if (onCall.length) bits.push(`${escapeHtml(joinAnd(onCall.map(c => c.name)))} ${onCall.length === 1 ? 'is' : 'are'} on call, not a published 24-hour hospital.`);
  const aes = list.find(c => c.id === 'aes-canberra');
  if (aes) bits.push(`${escapeHtml(aes.name)} moved to Lyneham on 29 April 2026. The old Gungahlin site is closed. Its status banner has read Critical Patients Only, so a non-critical case may be referred on.`);
  const capital = list.find(c => c.id === 'capital-veterinary-hospital-phillip');
  if (capital) bits.push(`${escapeHtml(capital.name)} is for existing clients only. Weekend hours on its pages do not match.`);
  const valley = list.find(c => c.id === 'valley-veterinary-emergency-holder');
  if (valley) bits.push(`${escapeHtml(valley.name)} is weekend daytime only.`);
  bits.push('Call before travelling. This is not every clinic in Canberra. Queanbeyan, in New South Wales, has no after-hours clinic of its own, so those suburbs use these listings. Other parts of the ACT are not listed.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function ntIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const lead = `<p>Greater Darwin listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  const roster = list.find(c => c.id === 'greater-darwin-after-hours-roster');
  if (roster) {
    bits.push('There is no published 24-hour hospital in Greater Darwin. After-hours care for the shared roster is one call-first pathway: the duty clinic rotates nightly, including weekends and public holidays, and the roster is not published.');
    bits.push('This directory does not give each participating clinic its own pin. The nine participating clinics named on the clinics’ own pages are Parap Veterinary Hospital (Parap), Palmerston Veterinary Hospital (Palmerston), All Pets Veterinary Hospital (Rapid Creek), Darwin Vet Hospital (Wanguri), Darwin My Vet Service (Wulagi), University Avenue Veterinary Hospital (Durack), Litchfield Veterinary Hospital (Coolalinga), Girraween Veterinary Hospital (Howard Springs) and Humpty Doo Vet Hospital (Humpty Doo).');
    bits.push('Those pages do not agree on the full list. Girraween Veterinary Hospital is on Parap’s list and not on University Avenue’s. Darwin My Vet Service is on University Avenue’s list and not on Parap’s. Call (08) 8981 9767 and go only to the clinic the call names.');
    bits.push('The Ark Animal Hospital and Howard Springs Veterinary Clinic run their own on-call services and are not on this roster. They are on the <a href="/areas/palmerston">Palmerston</a> and <a href="/areas/litchfield-and-howard-springs">Litchfield &amp; Howard Springs</a> pages.');
  }
  const ark = list.find(c => c.id === 'the-ark-animal-hospital-yarrawonga');
  if (ark) {
    bits.push(`${escapeHtml(ark.name)} is its own on-call service in Yarrawonga. It is not on the shared roster. A vet meets you at the clinic after you call. It is not a staffed overnight hospital.`);
    bits.push('The shared roster is on the <a href="/areas/darwin-and-northern-suburbs">Darwin &amp; Northern Suburbs</a> page.');
  }
  const howard = list.find(c => c.id === 'howard-springs-veterinary-clinic');
  if (howard) {
    bits.push(`${escapeHtml(howard.name)} is its own on-call service. It is not on the shared roster. After hours, call 0428 810 596. The page says you are seen at the Howard Springs clinic you are accustomed to visiting. It does not say the service is limited to existing clients.`);
    bits.push('Girraween Veterinary Hospital is named on the shared roster, not as a separate pin. The roster is on the <a href="/areas/darwin-and-northern-suburbs">Darwin &amp; Northern Suburbs</a> page.');
  }
  bits.push('Call before travelling. This is not every clinic in Greater Darwin. Alice Springs, Katherine and Tennant Creek are on the other Northern Territory area pages. Nhulunbuy, Jabiru and Kakadu have no verified after-hours vet. The nearest listed cover for those places is in this region, and the distance is long.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function ntRegionalIntro(list) {
  const places = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  const lead = `<p>Regional Northern Territory listings for this area: ${names}. ${list.length === 1 ? 'The suburb on this page is' : 'Suburbs on this page are'} ${places}.</p>`;
  const bits = [];
  bits.push(`${escapeHtml(joinAnd(list.map(c => c.name)))} ${list.length === 1 ? 'is listed' : 'are listed'} from published after-hours or on-call hours, not as a 24-hour hospital. On call means a vet answers a phone. It does not mean a vet is awake on site. There is no staffed 24-hour hospital in the regional Northern Territory, and distances between towns are long.`);
  const alice = list.find(c => c.id === 'alice-veterinary-centre');
  if (alice) bits.push(`${escapeHtml(alice.name)} publishes a 24-hour emergency line on the clinic number. The page does not say a vet is on site overnight, so it is on call. Yulara is about 450 km from Alice Springs and has no after-hours vet.`);
  const katherine = list.filter(c => c.region === 'Katherine & Big Rivers');
  if (katherine.length) bits.push('Katherine has two independent on-call services. They do not share a roster. Katherine Veterinary Clinic is the Northern Territory Veterinary Services line. Katherine Vet Care Centre publishes its own after-hours mobile, 0427 395 322. Nhulunbuy and the Gove Peninsula have no resident vet. Katherine is about 650 km away by road.');
  const barkly = list.find(c => c.id === 'barkly-veterinary-practice-tennant-creek');
  if (barkly) bits.push(`${escapeHtml(barkly.name)} is the only vet found in Tennant Creek. Call ahead to confirm after-hours availability. No clinic website was found. The 24/7 wording is the practice’s Facebook description, and the phone number is from directory listings. It is on call, not a staffed 24-hour hospital.`);
  bits.push('Call before travelling. This is not every clinic in the area, and it is not every Northern Territory town. Greater Darwin listings are on the other Northern Territory area pages.');
  return `${lead}<p>${bits.join(' ')}</p>`;
}

function vicStateIntro(list, areas) {
  const links = areas.map(area => `<a href="${area.path}">${escapeHtml(area.nav)}</a>`).join(', ');
  return `<p>This page lists ${list.length} Victorian services in the directory, grouped into ${areas.length} areas: ${links}.</p><p>Regional towns are included where a clinic website describes an after-hours, on-call or 24-hour service. Not every Victorian town is covered. Sydney and regional New South Wales are on the <a href="/states/nsw">New South Wales</a> page. South East Queensland and regional Queensland are on the <a href="/states/qld">Queensland</a> page. Greater Perth and regional Western Australia are on the <a href="/states/wa">Western Australia</a> page. Greater Adelaide and regional South Australia are on the <a href="/states/sa">South Australia</a> page. Greater Hobart and regional Tasmania are on the <a href="/states/tas">Tasmania</a> page. Canberra is on the <a href="/states/act">Australian Capital Territory</a> page. Greater Darwin and the regional Northern Territory are on the <a href="/states/nt">Northern Territory</a> page.</p>`;
}

function nswStateIntro(list, areas) {
  const links = areas.map(area => `<a href="${area.path}">${escapeHtml(area.nav)}</a>`).join(', ');
  const metro = areas.filter(area => NSW_REGIONS.includes(area.region)).length;
  const regional = areas.filter(area => NSW_REGIONAL_REGIONS.includes(area.region)).length;
  return `<p>This page lists ${list.length} New South Wales services in the directory, covering Greater Sydney and regional NSW, grouped into ${areas.length} areas: ${links}.</p><p>Greater Sydney, including the Central Coast and Blue Mountains, is ${metro} of those areas. Regional New South Wales is the other ${regional}, where a clinic website describes an after-hours, on-call, rotating or 24-hour service. It is not every New South Wales town, and it is not every Sydney suburb. Two regional hospitals publish round-the-clock care: Animal Referral &amp; Emergency Centre (AREC) Newcastle and Lake Road Veterinary Hospital in Wagga Wagga. Coffs Harbour and Port Macquarie each have one shared rotating roster, not a pin for each clinic. Albury is covered by the Family Vet Centre listing on the <a href="/areas/hume">Hume &amp; North East</a> page in Victoria, not as a separate New South Wales record. Queanbeyan and nearby NSW localities are included in the Canberra suburb search, on the Australian Capital Territory page, because no Queanbeyan after-hours clinic is listed. Victoria is on the <a href="/states/vic">Victoria</a> page. South East Queensland and regional Queensland are on the <a href="/states/qld">Queensland</a> page. Greater Perth and regional Western Australia are on the <a href="/states/wa">Western Australia</a> page. Greater Adelaide and regional South Australia are on the <a href="/states/sa">South Australia</a> page. Greater Hobart and regional Tasmania are on the <a href="/states/tas">Tasmania</a> page. Canberra is on the <a href="/states/act">Australian Capital Territory</a> page. Greater Darwin and the regional Northern Territory are on the <a href="/states/nt">Northern Territory</a> page.</p>`;
}

function qldStateIntro(list, areas) {
  const links = areas.map(area => `<a href="${area.path}">${escapeHtml(area.nav)}</a>`).join(', ');
  const metro = areas.filter(area => QLD_REGIONS.includes(area.region)).length;
  const regional = areas.filter(area => QLD_REGIONAL_REGIONS.includes(area.region)).length;
  return `<p>This page lists ${list.length} Queensland services in the directory, covering South East Queensland and regional Queensland, grouped into ${areas.length} areas: ${links}.</p><p>South East Queensland, including Brisbane, the Gold Coast and the Sunshine Coast, is ${metro} of those areas. Regional Queensland is the other ${regional}, where a clinic website describes an after-hours, on-call, rotating or 24-hour service. It is not every Queensland town, and it is not every Brisbane, Gold Coast or Sunshine Coast suburb. Four regional hospitals publish round-the-clock care: REDVets Toowoomba, NQ Care Veterinary Hospital in Townsville, JCU Vet in Townsville (dogs and cats) and Emergency Vets 24/7 Cairns. Charters Towers has one shared rotating roster, not a pin for each clinic. Hervey Bay is not listed, because the shared roster has no published phone number. Victoria is on the <a href="/states/vic">Victoria</a> page. Sydney and regional New South Wales are on the <a href="/states/nsw">New South Wales</a> page. Greater Perth and regional Western Australia are on the <a href="/states/wa">Western Australia</a> page. Greater Adelaide and regional South Australia are on the <a href="/states/sa">South Australia</a> page. Greater Hobart and regional Tasmania are on the <a href="/states/tas">Tasmania</a> page. Canberra is on the <a href="/states/act">Australian Capital Territory</a> page. Greater Darwin and the regional Northern Territory are on the <a href="/states/nt">Northern Territory</a> page.</p>`;
}

function waStateIntro(list, areas) {
  const links = areas.map(area => `<a href="${area.path}">${escapeHtml(area.nav)}</a>`).join(', ');
  const metro = areas.filter(area => WA_REGIONS.includes(area.region)).length;
  const regional = areas.filter(area => WA_REGIONAL_REGIONS.includes(area.region)).length;
  return `<p>This page lists ${list.length} Western Australian services in the directory, covering Greater Perth and regional WA, grouped into ${areas.length} areas: ${links}.</p><p>Greater Perth, including Peel and Mandurah, is ${metro} of those areas. Regional Western Australia is the other ${regional}, where a clinic website describes an after-hours, on-call or limited service. It is not every Western Australian town, and it is not every Perth suburb. Regional Western Australia has no staffed overnight hospital in this directory, and distances between towns are long. Albany Veterinary Hospital is on call and is not a 24-hour hospital. Blair Street Veterinary Hospital and Treendale Pet Medical are for existing clients only. Kimberley Vet Centre in Kununurra is from a directory mirror: call ahead to confirm after-hours availability. Victoria is on the <a href="/states/vic">Victoria</a> page. Sydney and regional New South Wales are on the <a href="/states/nsw">New South Wales</a> page. South East Queensland and regional Queensland are on the <a href="/states/qld">Queensland</a> page. Greater Adelaide and regional South Australia are on the <a href="/states/sa">South Australia</a> page. Greater Hobart and regional Tasmania are on the <a href="/states/tas">Tasmania</a> page. Canberra is on the <a href="/states/act">Australian Capital Territory</a> page. Greater Darwin and the regional Northern Territory are on the <a href="/states/nt">Northern Territory</a> page.</p>`;
}

function saStateIntro(list, areas) {
  const links = areas.map(area => `<a href="${area.path}">${escapeHtml(area.nav)}</a>`).join(', ');
  const metro = areas.filter(area => SA_REGIONS.includes(area.region)).length;
  const regional = areas.filter(area => SA_REGIONAL_REGIONS.includes(area.region)).length;
  return `<p>This page lists ${list.length} South Australian services in the directory, covering Greater Adelaide and regional SA, grouped into ${areas.length} areas: ${links}.</p><p>Greater Adelaide, including the Adelaide Hills and Mount Barker, is ${metro} of those areas. Regional South Australia is the other ${regional}, where a clinic website describes an after-hours, on-call or limited service. It is not every South Australian town, and it is not every Adelaide suburb. Limited after-hours services in Greater Adelaide and regional South Australia are not overnight cover. Roseworthy Veterinary Hospital is the only published 24-hour hospital outside Adelaide. Its Large Animal Hospital, including its after-hours service, is closed from 5pm Wednesday 23 December 2026 to 9am Monday 4 January 2027, and the small animal hospital stays open 24/7. Port Pirie and Port Augusta have no verified after-hours vet. Whyalla is about 165 km by road from Port Pirie, and that after-hours line ends at 10pm. The Fleurieu and Clare have no verified after-hours vet. Victoria is on the <a href="/states/vic">Victoria</a> page. Sydney and regional New South Wales are on the <a href="/states/nsw">New South Wales</a> page. South East Queensland and regional Queensland are on the <a href="/states/qld">Queensland</a> page. Greater Perth and regional Western Australia are on the <a href="/states/wa">Western Australia</a> page. Greater Hobart and regional Tasmania are on the <a href="/states/tas">Tasmania</a> page. Canberra is on the <a href="/states/act">Australian Capital Territory</a> page. Greater Darwin and the regional Northern Territory are on the <a href="/states/nt">Northern Territory</a> page.</p>`;
}

function tasStateIntro(list, areas) {
  const links = areas.map(area => `<a href="${area.path}">${escapeHtml(area.nav)}</a>`).join(', ');
  const metro = areas.filter(area => TAS_REGIONS.includes(area.region)).length;
  const regional = areas.filter(area => TAS_REGIONAL_REGIONS.includes(area.region)).length;
  return `<p>This page lists ${list.length} Tasmanian services in the directory, covering Greater Hobart and regional Tasmania, grouped into ${areas.length} areas: ${links}.</p><p>Greater Hobart is ${metro} of those areas. Regional Tasmania is the other ${regional}, where a clinic describes an after-hours or on-call service. It is not every Tasmanian town, and it is not every Hobart suburb. There is no staffed 24-hour hospital in Tasmania in this directory. Animal Emergency Service Hobart is temporarily closed to the public from 7am to 4pm Monday to Friday, so it is not a 24-hour hospital. Animal Emergency Hospital Launceston is open Friday 5pm to Monday 8am and public holidays only, not weeknights. Burnie and Devonport have no open after-hours vet. The nearest open care is Ulverstone and Turners Beach (Forth Valley Vet Clinic). Somerset and Wynyard are existing clients only. The east coast, the Huon Valley, the West Coast, and King Island and Flinders Island have no verified after-hours vet. The north-east (Scottsdale, Bridport, George Town and Derby) has no verified after-hours vet. Those localities stay in the suburb search. Victoria is on the <a href="/states/vic">Victoria</a> page. Sydney and regional New South Wales are on the <a href="/states/nsw">New South Wales</a> page. South East Queensland and regional Queensland are on the <a href="/states/qld">Queensland</a> page. Greater Perth and regional Western Australia are on the <a href="/states/wa">Western Australia</a> page. Greater Adelaide and regional South Australia are on the <a href="/states/sa">South Australia</a> page. Canberra is on the <a href="/states/act">Australian Capital Territory</a> page. Greater Darwin and the regional Northern Territory are on the <a href="/states/nt">Northern Territory</a> page.</p>`;
}

function actStateIntro(list, areas) {
  const links = areas.map(area => `<a href="${area.path}">${escapeHtml(area.nav)}</a>`).join(', ');
  return `<p>This page lists ${list.length} Canberra services in the directory, grouped into ${areas.length} areas: ${links}.</p><p>Coverage here is Canberra. Queanbeyan and nearby NSW localities are in the suburb search and use these listings, because no after-hours clinic was found in Queanbeyan, Jerrabomberra or Googong. It is not every ACT locality. Walk-in urgent care in Dickson is not overnight, and Valley Veterinary Emergency is weekend daytime only. Capital Veterinary Hospital is existing clients only after hours. Victoria is on the <a href="/states/vic">Victoria</a> page. Sydney and regional New South Wales are on the <a href="/states/nsw">New South Wales</a> page. South East Queensland and regional Queensland are on the <a href="/states/qld">Queensland</a> page. Greater Perth and regional Western Australia are on the <a href="/states/wa">Western Australia</a> page. Greater Adelaide and regional South Australia are on the <a href="/states/sa">South Australia</a> page. Greater Hobart and regional Tasmania are on the <a href="/states/tas">Tasmania</a> page. Greater Darwin and the regional Northern Territory are on the <a href="/states/nt">Northern Territory</a> page.</p>`;
}

function ntStateIntro(list, areas) {
  const links = areas.map(area => `<a href="${area.path}">${escapeHtml(area.nav)}</a>`).join(', ');
  const metro = areas.filter(area => NT_REGIONS.includes(area.region)).length;
  const regional = areas.filter(area => NT_REGIONAL_REGIONS.includes(area.region)).length;
  return `<p>This page lists ${list.length} Northern Territory services in the directory, covering Greater Darwin and regional NT, grouped into ${areas.length} areas: ${links}.</p><p>Greater Darwin, including Darwin, Palmerston, Litchfield and Howard Springs, is ${metro} of those areas. Regional Northern Territory is the other ${regional}, where a clinic describes an after-hours or on-call service. It is not every Northern Territory town. There is no published 24-hour hospital and no staffed 24-hour hospital. In Greater Darwin most after-hours care is one shared nightly roster on (08) 8981 9767. The duty clinic changes each night, so the participating clinics are not separate pins. The Ark Animal Hospital and Howard Springs Veterinary Clinic are their own on-call services and are not on that roster. Alice Springs, Katherine and Tennant Creek are on call, not staffed overnight hospitals. Katherine’s two clinics do not share a roster. Nhulunbuy and the Gove Peninsula, Jabiru, Kakadu and West Arnhem, and Yulara have no verified after-hours vet. Batchelor, Adelaide River and the other Darwin satellite towns outside the Greater Darwin suburb list have no local after-hours clinic. Those localities stay in the suburb search. Victoria is on the <a href="/states/vic">Victoria</a> page. Sydney and regional New South Wales are on the <a href="/states/nsw">New South Wales</a> page. South East Queensland and regional Queensland are on the <a href="/states/qld">Queensland</a> page. Greater Perth and regional Western Australia are on the <a href="/states/wa">Western Australia</a> page. Greater Adelaide and regional South Australia are on the <a href="/states/sa">South Australia</a> page. Greater Hobart and regional Tasmania are on the <a href="/states/tas">Tasmania</a> page. Canberra is on the <a href="/states/act">Australian Capital Territory</a> page.</p>`;
}

function stateDescription(state, list) {
  if (state.code === 'NSW') return `${list.length} after-hours and 24-hour veterinary listings in New South Wales, covering Greater Sydney and regional towns in this directory. Not every NSW town is covered. Call before travelling.`;
  if (state.code === 'QLD') return `${list.length} after-hours and 24-hour veterinary listings in Queensland, covering South East Queensland and regional towns in this directory. Not every Queensland town is covered. Call before travelling.`;
  if (state.code === 'WA') return `${list.length} after-hours and 24-hour veterinary listings in Western Australia, covering Greater Perth and regional towns in this directory. Regional Western Australia has no staffed overnight hospital, and distances between towns are long. Not every WA town is covered. Call before travelling.`;
  if (state.code === 'SA') return `${list.length} after-hours and 24-hour veterinary listings in South Australia, covering Greater Adelaide and regional towns in this directory. Roseworthy Veterinary Hospital is the only published 24-hour hospital outside Adelaide. Not every SA town is covered. Call before travelling.`;
  if (state.code === 'TAS') return `${list.length} after-hours veterinary listings in Tasmania, covering Greater Hobart and regional towns in this directory. There is no staffed 24-hour hospital. Animal Emergency Hospital Launceston is open Friday 5pm to Monday 8am and public holidays only, not weeknights. Not every Tasmanian town is covered. Call before travelling.`;
  if (state.code === 'ACT') return `${list.length} after-hours and 24-hour veterinary listings in Canberra, Australian Capital Territory. Queanbeyan NSW is included in the suburb search. Not every ACT locality is covered. Call before travelling.`;
  if (state.code === 'NT') return `${list.length} after-hours veterinary listings in the Northern Territory, covering Greater Darwin and regional towns in this directory. There is no staffed 24-hour hospital. Nhulunbuy, Jabiru, Kakadu and Yulara have no verified after-hours vet. Not every NT town is covered. Call before travelling.`;
  return `${list.length} after-hours and 24-hour veterinary listings in Victoria. Not every Victorian town is covered. Call before travelling.`;
}

function describeArea(list) {
  const places = joinAnd([...new Set(list.map(c => c.suburb))]);
  const noun = list.length === 1 ? 'service' : 'services';
  return `${this.h1}. ${list.length} listed ${noun} in ${places}. Call before travelling. This page is not a complete list of local clinics.`;
}

function melbourneIntro(list) {
  const moorabbin = list.find(c => c.id === 'aec-moorabbin');
  const grouped = list.filter(c => c.id === 'aec-frankston' || c.id === 'gvh-werribee');
  const sentences = [];
  if (moorabbin) sentences.push(`${escapeHtml(moorabbin.name)} is listed in ${escapeHtml(moorabbin.suburb)}, the suburb on its street address.`);
  if (grouped.length) sentences.push(`${escapeHtml(joinAnd(grouped.map(c => `${c.name} in ${c.suburb}`)))} ${grouped.length > 1 ? 'are' : 'is'} on this Melbourne page rather than a separate area page.`);
  sentences.push(`${escapeHtml('Peninsula Vet Emergency & Referral Hospital')} in Mornington is on the <a href="/areas/mornington-peninsula">Mornington Peninsula</a> page.`);
  sentences.push('This is not every emergency clinic in Melbourne. A suburb that is missing has not been surveyed for this directory.');
  return `<p>The Melbourne section of this directory has ${list.length} published 24-hour veterinary hospitals: ${escapeHtml(joinAnd(list.map(c => `${c.name} (${c.suburb})`)))}.</p><p>${sentences.join(' ')}</p>`;
}

function morningtonIntro(list) {
  const c = list[0];
  return `<p>${escapeHtml(c.name)} in ${escapeHtml(c.suburb)} publishes round-the-clock emergency care at ${escapeHtml(formatAddress(c))}. It is a 24-hour hospital. The phone number in this directory is ${escapeHtml(formatPhone(c.phone))}.</p><p>Animal Emergency Centre Frankston stays on the <a href="/areas/melbourne">Melbourne</a> page. This is not every clinic on the Mornington Peninsula.</p>`;
}

function yarraIntro(list) {
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  return `<p>Yarra Valley and outer-east listings are ${names}. Both publish an on-call vet. They are not 24-hour hospitals. Call before travelling.</p>`;
}

function geelongIntro(list) {
  const bits = list.map(c => `${escapeHtml(c.name)} in ${escapeHtml(c.suburb)} (${escapeHtml(formatAddress(c))}, ${escapeHtml(formatPhone(c.phone))})`).join(' and ');
  return `<p>The Geelong listings are ${list.length} published 24-hour hospitals: ${bits}. They are different clinics. This page cannot tell you which one can accept a patient.</p><p>On-call clinics in Colac are on the <a href="/areas/colac">Colac</a> page. No separate Surf Coast after-hours hospital is listed.</p>`;
}

function colacIntro(list) {
  const names = escapeHtml(joinAnd(list.map(c => `${c.name} in ${c.suburb}`)));
  return `<p>This page lists ${list.length} on-call clinics: ${names}. They are not published 24-hour hospitals. Call before travelling and confirm where to go.</p><p>Published 24-hour hospitals for this part of Victoria are on the <a href="/areas/geelong">Geelong</a> page.</p>`;
}

function ballaratIntro(list) {
  const c = list[0];
  return `<p>The Ballarat listing is ${escapeHtml(c.name)} at ${escapeHtml(formatAddress(c))}. It is a call-first after-hours pathway, not a published 24-hour hospital. Published hours: ${escapeHtml(withPeriod(c.published_hours_summary))}</p><p>${escapeHtml(publicNote(c))} This record has no directions link, because the clinic asks you to confirm the treatment location on the phone. The Geelong and Melbourne pages list the published 24-hour hospitals those overnight calls are directed toward.</p>`;
}

function bendigoIntro(list) {
  const central = list.find(c => c.id === 'central-bendigo');
  const towns = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  return `<p>Bendigo and central Victorian listings on this page are in ${towns}. Central Veterinary Emergency is not a published 24-hour hospital. The other listings are separate on-call services.</p><p>${escapeHtml(central.name)} at ${escapeHtml(formatAddress(central))} uses ${escapeHtml(formatPhone(central.phone))}. ${escapeHtml(publicNote(central))} This record has no directions link, because the treatment location is confirmed when you call.</p>`;
}

function humeIntro(list) {
  const towns = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  return `<p>Hume and north-east listings are on-call services in ${towns}. None is a published 24-hour hospital. Call first and confirm where to go.</p><p>Family Vet Centre in Wodonga is listed for existing clients of its Wodonga and Albury clinics. The address stays in Wodonga. Albury suburbs in the search use this listing. After 10pm, urgent cases are directed to Lake Road Veterinary Clinic in Wagga Wagga. Murray River Animal Hospital is on call until 10pm and shares that roster with Fur Life Albury.</p>`;
}

function loddonIntro(list) {
  const towns = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  return `<p>Murray and Mallee listings are in ${towns}. They are on-call or limited after-hours services, not published 24-hour hospitals.</p><p>Benetook Veterinary Clinic publishes weekend and public-holiday cover from 8:30am to 5pm only. It is not an overnight service.</p>`;
}

function wimmeraIntro(list) {
  const towns = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  return `<p>Wimmera and south-west listings are on-call services in ${towns}. They are not published 24-hour hospitals. Horsham Veterinary Hospital puts after-hours callers through to a triage service that can contact its on-call vets. The Vet Group publishes an on-call emergency team at Wollaston in Warrnambool and at Portland.</p>`;
}

function gippslandIntro(list) {
  const towns = escapeHtml(joinAnd([...new Set(list.map(c => c.suburb))]));
  const warragul = list.find(c => c.id === 'gippsland-warragul');
  return `<p>Gippsland listings in this directory are in ${towns}. Gippsland Pet Emergency in ${escapeHtml(warragul.suburb)} publishes hours from Friday 6 pm to Monday 8 am, plus public holidays. The other listings are on-call, rotating or existing-client services, not one 24-hour hospital for the region.</p><p>Traralgon Veterinary Centre and Moe Veterinary Centre are existing clients only. Gippsland Veterinary Group is available to new clients; a telehealth fee can apply for new or inactive companion-animal clients. This is not every Gippsland town.</p>`;
}

function prerenderHomepage(indexHtml, clinics, areas) {
  let html = indexHtml;
  const ordered = rankClinics(clinics, null);
  const results = `<div id="results" class="cards" aria-busy="false">\n${ordered.map(staticCard).join('\n')}\n</div>`;
  html = replaceOnce(html, '<div id="results" class="cards" aria-busy="true"></div>', results, 'homepage results marker');
  html = replaceOnce(
    html,
    '<p id="results-summary" role="status">Preparing clinic details…</p>',
    `<p id="results-summary" role="status">${ordered.length} listed services · Choose a suburb to sort by approximate distance</p>`,
    'homepage summary marker',
  );
  html = replaceOnce(html, 'Loading the directory…', '', 'homepage loading text');
  html = replaceOnce(html, '<div id="browse-slot"></div>', browseNav(areas), 'homepage browse slot');
  const jsonLd = jsonLdScript({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        name: 'Vet After Hours',
        url: `${SITE}/`,
        description: HOME_DESCRIPTION,
        inLanguage: 'en-AU',
        areaServed: coverageAreaServed(),
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE}/#directory`,
        name: 'After-hours veterinary directory for Victoria, New South Wales, Queensland, Western Australia, South Australia, Tasmania, Canberra and the Northern Territory',
        numberOfItems: ordered.length,
        itemListElement: ordered.map((clinic, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: clinic.name,
          url: canonicalUrl(`/clinics/${clinic.id}`),
        })),
      },
    ],
  });
  html = replaceOnce(html, '</head>', `${jsonLd}\n</head>`, 'homepage head');
  if (!html.includes(HOME_TITLE) || !html.includes(HOME_DESCRIPTION)) throw new Error('homepage title or description does not match the national copy');
  return html;
}

function statePage(state) {
  const lastmod = maxDate(state.clinics.map(clinicLastmod));
  const description = stateDescription(state, state.clinics);
  const areaLinks = `<ul class="related">${state.areas.map(area => `<li><a href="${area.path}">${escapeHtml(area.nav)}</a> <span>${area.clinics.length} listed</span></li>`).join('')}</ul>`;
  const body = `${crumbs([{href: '/', label: 'Directory'}, {label: state.nav}])}
<h1>${escapeHtml(state.h1)}</h1>
${state.intro(state.clinics, state.areas)}
${CALLOUT}
<h2>Areas</h2>
${areaLinks}
<h2>Listed services</h2>
<div class="cards">${state.clinics.map(staticCard).join('')}</div>
${relatedNav(state.areas, state.path)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl(state.path)}#webpage`,
        url: canonicalUrl(state.path),
        name: state.title,
        description,
        dateModified: lastmod,
        inLanguage: 'en-AU',
        isPartOf: {'@id': `${SITE}/#website`},
        areaServed: stateAreaServed(state.code),
        hasPart: state.areas.map(area => ({'@type': 'CollectionPage', name: area.nav, url: canonicalUrl(area.path)})),
        mainEntity: itemList(state.clinics, state.h1),
      },
      breadcrumbNode(state.path, [{href: '/', label: 'Directory'}, {label: state.nav}]),
    ],
  };
  return {
    path: state.path,
    file: state.file,
    lastmod,
    html: pageShell({title: state.title, description, path: state.path, lastmod, jsonLd, body}),
  };
}

function areaPage(area, areas) {
  const lastmod = maxDate(area.clinics.map(clinicLastmod));
  const description = area.description(area.clinics);
  const body = `${crumbs([{href: '/', label: 'Directory'}, {label: area.nav}])}
<h1>${escapeHtml(area.h1)}</h1>
${area.intro(area.clinics)}
${clientsOnlyBanner(area.clinics)}
${CALLOUT}
<h2>Listed services</h2>
<div class="cards">${area.clinics.map(staticCard).join('')}</div>
${relatedNav(areas, area.path)}`;
  return {
    path: area.path,
    file: area.file,
    lastmod,
    html: pageShell({title: area.title, description, path: area.path, lastmod, jsonLd: collectionJsonLd(area, description, lastmod), body}),
  };
}

function twentyFourPage(clinics, areas) {
  const lastmod = maxDate(clinics.map(clinicLastmod));
  const description = `${clinics.length} veterinary hospitals in this directory publish round-the-clock emergency care in Victoria, New South Wales (Greater Sydney, Newcastle and Wagga Wagga), Queensland (South East Queensland, Toowoomba, Townsville and Cairns), Greater Perth, Greater Adelaide, Roseworthy or Canberra. Roseworthy Veterinary Hospital is the only published 24-hour hospital outside Adelaide. Regional Western Australia, Tasmania and the Northern Territory have no staffed overnight hospital. Call before travelling. Published hours are not live availability, and this is not every hospital in Australia.`;
  const other = areas.filter(area => area.clinics.some(c => c.service_type !== 'hospital_24h'));
  const body = `${crumbs([{href: '/', label: 'Directory'}, {label: '24-hour emergency vets'}])}
<h1>${escapeHtml(TWENTY_FOUR.h1)}</h1>
<p>These ${clinics.length} records are the veterinary hospitals in the directory whose published service is round the clock, in Victoria, Greater Sydney and regional New South Wales, South East Queensland and regional Queensland, Greater Perth, Greater Adelaide, Roseworthy and Canberra: ${escapeHtml(joinAnd(clinics.map(c => `${c.name} in ${c.suburb}`)))}. Each listing below uses the hours text stored for that clinic. In regional New South Wales the published 24-hour hospitals in this directory are Animal Referral &amp; Emergency Centre (AREC) Newcastle and Lake Road Veterinary Hospital in Wagga Wagga. In regional Queensland they are REDVets Toowoomba, NQ Care Veterinary Hospital in Townsville, JCU Vet in Townsville (dogs and cats) and Emergency Vets 24/7 Cairns. In regional South Australia the only published 24-hour hospital is Roseworthy Veterinary Hospital, for small animals. Its Large Animal Hospital, including its after-hours service, is closed from 5pm Wednesday 23 December 2026 to 9am Monday 4 January 2027. The small animal hospital stays open 24/7. Regional Western Australia has no staffed overnight hospital in this directory, and distances between towns are long. Not every town in New South Wales, Queensland, Western Australia or South Australia has a published 24-hour hospital here. Tasmania and the Northern Territory have no staffed 24-hour hospital in this directory. Animal Emergency Hospital Launceston is open Friday 5pm to Monday 8am and public holidays only, not weeknights, so it is not on this page. Greater Hobart and Greater Darwin have no published 24-hour hospital either.</p>
<p>Listings that are not published as 24-hour hospitals are on the ${joinAnd(other.map(area => `<a href="${area.path}">${escapeHtml(area.nav)}</a>`))} pages. A published 24-hour schedule is not confirmation the hospital can accept your pet.</p>
${CALLOUT}
<h2>Published 24-hour hospitals</h2>
<div class="cards">${clinics.map(staticCard).join('')}</div>
${relatedNav(areas, TWENTY_FOUR.path)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl(TWENTY_FOUR.path)}#webpage`,
        url: canonicalUrl(TWENTY_FOUR.path),
        name: TWENTY_FOUR.title,
        description,
        dateModified: lastmod,
        inLanguage: 'en-AU',
        isPartOf: {'@id': `${SITE}/#website`},
        areaServed: coverageAreaServed(),
        mainEntity: itemList(clinics, 'Published 24-hour veterinary hospitals in Victoria, New South Wales, Queensland, Greater Perth, Greater Adelaide, Roseworthy and Canberra'),
      },
      breadcrumbNode(TWENTY_FOUR.path, [{href: '/', label: 'Directory'}, {label: '24-hour emergency vets'}]),
    ],
  };
  return {
    path: TWENTY_FOUR.path,
    file: TWENTY_FOUR.file,
    lastmod,
    html: pageShell({title: TWENTY_FOUR.title, description, path: TWENTY_FOUR.path, lastmod, jsonLd, body}),
  };
}

function clinicPage(clinic, areas) {
  const area = areas.find(item => item.clinicIds.includes(clinic.id));
  const path = `/clinics/${clinic.id}`;
  const lastmod = clinicLastmod(clinic);
  const title = `${clinic.name} in ${clinic.suburb} | Vet After Hours`;
  const description = clinicDescription(clinic);
  const hours = openingHoursFor(clinic);
  const note = publicNote(clinic);
  const siblings = sortClinics(area.clinics.filter(item => item.id !== clinic.id));
  const directions = directionsUrl(clinic);
  const number = callNumber(clinic);
  const phone = formatPhone(number);
  const callText = clinic.after_hours_phone && clinic.after_hours_phone !== clinic.phone ? `Call after hours ${phone}` : `Call ${phone}`;
  const source = `<a href="${escapeHtml(clinic.source_url)}" target="_blank" rel="noopener noreferrer">View the published clinic source</a>`;
  const directionsBlock = directions
    ? `<a class="button secondary" href="${escapeHtml(directions)}" target="_blank" rel="noopener noreferrer">Get directions</a>`
    : '<p>This listing does not include a directions link. Confirm where to go when you call.</p>';
  const siblingBlock = siblings.length
    ? `<ul class="related">${siblings.map(item => `<li><a href="/clinics/${escapeHtml(item.id)}">${escapeHtml(item.name)}</a> <span>in ${escapeHtml(item.suburb)}</span></li>`).join('')}</ul>`
    : `<p>This is the only ${escapeHtml(area.nav)} listing in the directory. <a href="${area.path}">Back to ${escapeHtml(area.nav)}</a>.</p>`;
  const roundTheClock = clinic.service_type === 'hospital_24h';
  const state = STATES.find(item => item.code === area.state);
  const body = `${crumbs([{href: '/', label: 'Directory'}, {href: state.path, label: state.nav}, {href: area.path, label: area.nav}, {label: clinic.name}])}
<p>${badgeHtml(clinic)}</p>
<h1>${escapeHtml(clinic.name)}</h1>
<p class="lede">${escapeHtml(clinicLede(clinic))}</p>
${CALLOUT}
<h2>Contact</h2>
<p class="address">${escapeHtml(formatAddress(clinic))}</p>
${afterHoursPhoneHtml(clinic)}
<div class="card-actions"><a class="button primary" href="tel:${escapeHtml(number)}">${escapeHtml(callText)}</a>${directions ? directionsBlock : ''}</div>
${directions ? '' : directionsBlock}
<h2>Published hours</h2>
${hoursHtml(clinic)}
${note ? `<p class="notice">${escapeHtml(note)}</p>` : ''}
<p>${escapeHtml(reviewMeta(clinic))}. These details come from the clinic’s published website. A website review is not a call to the clinic and it does not show whether they can accept a patient. ${source}.</p>
<p><a href="${escapeHtml(reportHref(clinic))}">Report an issue with this listing</a></p>
<h2>More in this directory</h2>
<p><a href="${area.path}">${escapeHtml(area.nav)} listings</a> · <a href="${state.path}">${escapeHtml(state.nav)}</a></p>
${siblingBlock}
<p>${roundTheClock ? 'This hospital is on the ' : 'This service is not published as a 24-hour hospital. See the '}<a href="${TWENTY_FOUR.path}">24-hour emergency vets</a> page, which lists published round-the-clock hospitals in Victoria, New South Wales, Queensland, Greater Perth, Greater Adelaide, Roseworthy and Canberra.</p>`;
  const entity = {
    '@type': 'VeterinaryCare',
    '@id': `${canonicalUrl(path)}#clinic`,
    name: clinic.name,
    url: clinic.source_url,
    telephone: schemaTelephone(callNumber(clinic)),
    address: postalAddress(clinic),
    areaServed: {
      '@type': 'City',
      name: clinic.suburb,
      containedInPlace: {'@type': 'State', name: STATE_NAME[clinic.state] || clinic.state},
    },
    ...hours,
  };
  if (!entity.telephone) delete entity.telephone;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl(path)}#webpage`,
        url: canonicalUrl(path),
        name: title,
        description,
        dateModified: lastmod,
        inLanguage: 'en-AU',
        isPartOf: {'@id': `${SITE}/#website`},
        about: {'@id': entity['@id']},
      },
      entity,
      breadcrumbNode(path, [{href: '/', label: 'Directory'}, {href: state.path, label: state.nav}, {href: area.path, label: area.nav}, {label: clinic.name}]),
    ],
  };
  return {path, file: `clinics/${clinic.id}.html`, lastmod, html: pageShell({title, description, path, lastmod, jsonLd, body})};
}

function notFoundPage(areas) {
  const body = `<h1>Page not found</h1>
<p class="lede">That address isn’t part of Vet After Hours. The directory, area pages and published 24-hour list are linked below.</p>
${CALLOUT}
<ul class="related"><li><a href="/">Veterinary directory</a></li>${STATES.map(state => `<li><a href="${state.path}">${escapeHtml(state.nav)}</a></li>`).join('')}${areas.map(area => `<li><a href="${area.path}">${escapeHtml(area.nav)}</a></li>`).join('')}<li><a href="${TWENTY_FOUR.path}">${escapeHtml(TWENTY_FOUR.nav)}</a></li><li><a href="/guides">Pet emergency guides</a></li><li><a href="/information">Privacy and data sources</a></li></ul>`;
  return pageShell({
    title: 'Page not found — Vet After Hours',
    description: 'This address isn’t a Vet After Hours page. Search the directory or browse Victoria, New South Wales, Queensland, Western Australia, South Australia, Tasmania, Canberra or the Northern Territory.',
    path: '',
    robots: 'noindex',
    body,
  });
}

function staticCard(clinic) {
  const number = callNumber(clinic);
  const phone = formatPhone(number);
  const callText = clinic.after_hours_phone && clinic.after_hours_phone !== clinic.phone ? `Call after hours ${phone}` : `Call ${phone}`;
  const directions = directionsUrl(clinic);
  const note = publicNote(clinic);
  const secondary = directions
    ? `<a class="button secondary" href="${escapeHtml(directions)}" target="_blank" rel="noopener noreferrer">Get directions</a>`
    : `<a class="button secondary" href="${escapeHtml(clinic.source_url)}" target="_blank" rel="noopener noreferrer">Clinic website</a>`;
  return `<article class="card"><div class="card-top">${badgeHtml(clinic)}</div><h3><a href="/clinics/${escapeHtml(clinic.id)}">${escapeHtml(clinic.name)}</a></h3><p class="address">${escapeHtml(formatAddress(clinic))}</p>${hoursHtml(clinic)}<p class="details">Hours and availability may change, including on public holidays. Call the clinic to confirm before travelling.</p>${note ? `<p class="notice">${escapeHtml(note)}</p>` : ''}${afterHoursPhoneHtml(clinic)}<div class="card-actions"><a class="button primary" href="tel:${escapeHtml(number)}">${escapeHtml(callText)}</a>${secondary}</div><p class="card-meta"><span>${escapeHtml(reviewMeta(clinic))}</span></p></article>`;
}

function travelSentence(clinic) {
  if (clinic.after_hours_phone && clinic.after_hours_phone !== clinic.phone) {
    return `After hours, call ${formatPhone(clinic.after_hours_phone)} before travelling. The clinic number is ${formatPhone(clinic.phone)}.`;
  }
  return `Call ${formatPhone(clinic.phone)} before travelling.`;
}

function clinicLede(clinic) {
  const access = clinic.existing_clients_only ? ' The clinic describes this after-hours service as existing clients only.' : '';
  return `${clinic.name} is listed at ${formatAddress(clinic)}. The directory classifies it as ${article(serviceLabel(clinic))} ${lowerFirst(serviceLabel(clinic))}.${access} ${reviewMeta(clinic)}. ${travelSentence(clinic)}`;
}

function clinicDescription(clinic) {
  const hours = clinic.public_hours || clinic.published_hours_summary;
  const access = clinic.existing_clients_only ? ' Existing clients only.' : '';
  return `${clinic.name} — ${serviceLabel(clinic)} at ${formatAddress(clinic)}. ${withPeriod(hours)}${access} ${travelSentence(clinic)}`;
}

function clientsOnlyBanner(list) {
  const flagged = list.filter(c => c.existing_clients_only);
  if (!flagged.length) return '';
  const names = joinAnd(flagged.map(c => c.name));
  const verb = flagged.length > 1 ? 'publish' : 'publishes';
  return `<p><span class="badge clients-only">Existing clients only</span> ${escapeHtml(names)} ${verb} after-hours care for existing clients. Call the clinic if you are not sure that includes you.</p>`;
}

function collectionJsonLd(area, description, lastmod) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl(area.path)}#webpage`,
        url: canonicalUrl(area.path),
        name: area.title,
        description,
        dateModified: lastmod,
        inLanguage: 'en-AU',
        isPartOf: {'@id': `${SITE}/#website`},
        areaServed: areaContained(area),
        mainEntity: itemList(area.clinics, area.h1),
      },
      breadcrumbNode(area.path, [{href: '/', label: 'Directory'}, {label: area.nav}]),
    ],
  };
}

function itemList(clinics, name) {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: clinics.length,
    itemListElement: clinics.map((clinic, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: clinic.name,
      url: canonicalUrl(`/clinics/${clinic.id}`),
    })),
  };
}

function breadcrumbNode(path, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl(path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? {item: canonicalUrl(item.href)} : {}),
    })),
  };
}

function postalAddress(clinic) {
  const address = {
    '@type': 'PostalAddress',
    streetAddress: clinic.address,
    addressLocality: clinic.suburb,
    addressRegion: clinic.state,
    addressCountry: clinic.country,
  };
  if (clinic.postcode) address.postalCode = clinic.postcode;
  return address;
}

function browseNav(areas) {
  const groups = [
    {title: 'Victoria', state: 'VIC', href: '/states/vic'},
    {title: 'New South Wales', state: 'NSW', href: '/states/nsw'},
    {title: 'Queensland', state: 'QLD', href: '/states/qld'},
    {title: 'Western Australia', state: 'WA', href: '/states/wa'},
    {title: 'South Australia', state: 'SA', href: '/states/sa'},
    {title: 'Tasmania', state: 'TAS', href: '/states/tas'},
    {title: 'Canberra, ACT', state: 'ACT', href: '/states/act'},
    {title: 'Northern Territory', state: 'NT', href: '/states/nt'},
  ];
  const blocks = groups.map(group => {
    const links = areas.filter(area => area.state === group.state).map(area => `<li><a href="${area.path}">${escapeHtml(area.nav)}</a></li>`).join('');
    return `<div class="browse-group"><h3><a href="${group.href}">${escapeHtml(group.title)}</a></h3><ul class="browse-links">${links}</ul></div>`;
  }).join('');
  return `<nav class="browse" id="browse" aria-labelledby="browse-title"><h2 id="browse-title">Browse by area</h2>${blocks}<ul class="browse-links"><li><a href="${TWENTY_FOUR.path}">${escapeHtml(TWENTY_FOUR.nav)}</a></li></ul></nav>`;
}

function relatedNav(areas, currentPath) {
  const links = [
    {href: '/', label: 'Full directory'},
    ...STATES.filter(state => state.path !== currentPath).map(state => ({href: state.path, label: state.nav})),
    ...areas.filter(area => area.path !== currentPath).map(area => ({href: area.path, label: area.nav})),
  ];
  if (currentPath !== TWENTY_FOUR.path) links.push({href: TWENTY_FOUR.path, label: TWENTY_FOUR.nav});
  return `<nav aria-label="Related pages"><h2>Other pages</h2><ul class="related">${links.map(link => `<li><a href="${link.href}">${escapeHtml(link.label)}</a></li>`).join('')}</ul></nav>`;
}

function crumbs(items) {
  const html = items.map((item, index) => {
    const last = index === items.length - 1;
    if (last || !item.href) return `<span>${escapeHtml(item.label)}</span>`;
    return `<a href="${item.href}">${escapeHtml(item.label)}</a>`;
  }).join(' / ');
  return `<nav class="crumbs" aria-label="Breadcrumb">${html}</nav>`;
}

function pageShell({title, description, path, jsonLd, body, robots, ogType, image, imageAlt, twitterCard, mainClass, scripts}) {
  const canonical = path ? `<link rel="canonical" href="${canonicalUrl(path)}">` : '';
  const robotsMeta = robots ? `<meta name="robots" content="${escapeHtml(robots)}">` : '';
  const url = path ? canonicalUrl(path) : `${SITE}/`;
  return `<!doctype html>
<html lang="en-AU">
<head>
${GOOGLE_TAG}
${ADSENSE_TAG}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
${robotsMeta}
${canonical}
<meta name="theme-color" content="#124e46">
${socialMeta({title, description, url, ogType, image, imageAlt, twitterCard})}
${jsonLd ? jsonLdScript(jsonLd) : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
${scriptTags(scripts)}
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header class="header wrap"><a class="brand" href="/" aria-label="Vet After Hours home"><img src="/favicon.svg" width="43" height="43" alt="">vetafterhours</a><nav aria-label="Main navigation"><a class="nav-keep" href="/guides">Guides</a><a href="/">Back to the directory</a></nav></header>
<main id="content" class="${escapeHtml(mainClass || 'wrap info-page')}">
${body}
</main>
<footer class="footer wrap"><div><strong>vetafterhours.au</strong><p>Helping you find the next step.</p></div><div><a href="mailto:hello@vetafterhours.au">hello@vetafterhours.au</a><a href="/guides">Guides</a><a href="/information">Privacy &amp; data sources</a></div><p class="pilot">Victoria, New South Wales, Queensland, Western Australia, South Australia, Tasmania, Canberra and the Northern Territory<br>Website-checked listings. Not every town is covered.</p></footer>
</body>
</html>
`;
}

function socialMeta({title, description, url, ogType, image, imageAlt, twitterCard}) {
  const imageTags = image ? `<meta property="og:image" content="${escapeHtml(image)}">${imageAlt ? `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}">` : ''}<meta name="twitter:image" content="${escapeHtml(image)}">` : '';
  return `<meta property="og:type" content="${escapeHtml(ogType || 'website')}">
<meta property="og:site_name" content="Vet After Hours">
<meta property="og:locale" content="en_AU">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${escapeHtml(url)}">
${imageTags}<meta name="twitter:card" content="${escapeHtml(twitterCard || 'summary')}">
<meta name="twitter:title" content="${escapeHtml(title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">`;
}

function jsonLdScript(data) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

function scriptTags(scripts) {
  if (!Array.isArray(scripts) || !scripts.length) return '';
  return scripts.map(src => `<script type="module" src="${escapeHtml(src)}"></script>`).join('\n');
}

function sitemapXml(entries) {
  const urls = entries.map(entry => `  <url><loc>${xmlEscape(canonicalUrl(entry.path))}</loc><lastmod>${entry.lastmod}</lastmod></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function coverageAreaServed() {
  return [
    {'@type': 'State', name: 'Victoria', containedInPlace: {'@type': 'Country', name: 'Australia'}},
    {
      '@type': 'AdministrativeArea',
      name: 'New South Wales',
      containedInPlace: {'@type': 'Country', name: 'Australia'},
      containsPlace: [
        {'@type': 'AdministrativeArea', name: 'Greater Sydney'},
        {'@type': 'AdministrativeArea', name: 'Regional New South Wales'},
      ],
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Queensland',
      containedInPlace: {'@type': 'Country', name: 'Australia'},
      containsPlace: [
        {
          '@type': 'AdministrativeArea',
          name: 'South East Queensland',
          containsPlace: [
            {'@type': 'City', name: 'Brisbane'},
            {'@type': 'City', name: 'Gold Coast'},
            {'@type': 'AdministrativeArea', name: 'Sunshine Coast'},
          ],
        },
        {'@type': 'AdministrativeArea', name: 'Regional Queensland'},
      ],
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Western Australia',
      containedInPlace: {'@type': 'Country', name: 'Australia'},
      containsPlace: [
        {
          '@type': 'AdministrativeArea',
          name: 'Greater Perth',
          containsPlace: [
            {'@type': 'City', name: 'Perth'},
            {'@type': 'City', name: 'Mandurah'},
          ],
        },
        {'@type': 'AdministrativeArea', name: 'Regional Western Australia'},
      ],
    },
    {
      '@type': 'AdministrativeArea',
      name: 'South Australia',
      containedInPlace: {'@type': 'Country', name: 'Australia'},
      containsPlace: [
        {
          '@type': 'AdministrativeArea',
          name: 'Greater Adelaide',
          containsPlace: [
            {'@type': 'City', name: 'Adelaide'},
            {'@type': 'City', name: 'Mount Barker'},
          ],
        },
        {'@type': 'AdministrativeArea', name: 'Regional South Australia'},
      ],
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Tasmania',
      containedInPlace: {'@type': 'Country', name: 'Australia'},
      containsPlace: [
        {
          '@type': 'AdministrativeArea',
          name: 'Greater Hobart',
          containsPlace: [{'@type': 'City', name: 'Hobart'}],
        },
        {'@type': 'AdministrativeArea', name: 'Regional Tasmania'},
      ],
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Canberra',
      containedInPlace: {'@type': 'State', name: 'Australian Capital Territory', containedInPlace: {'@type': 'Country', name: 'Australia'}},
      containsPlace: [
        {'@type': 'City', name: 'Canberra'},
        {'@type': 'City', name: 'Queanbeyan', containedInPlace: {'@type': 'State', name: 'New South Wales'}},
      ],
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Northern Territory',
      containedInPlace: {'@type': 'Country', name: 'Australia'},
      containsPlace: [
        {
          '@type': 'AdministrativeArea',
          name: 'Greater Darwin',
          containsPlace: [
            {'@type': 'City', name: 'Darwin'},
            {'@type': 'City', name: 'Palmerston'},
          ],
        },
        {'@type': 'AdministrativeArea', name: 'Regional Northern Territory'},
      ],
    },
  ];
}

function stateAreaServed(code) {
  if (code === 'NSW') {
    return {
      '@type': 'AdministrativeArea',
      name: 'New South Wales',
      containsPlace: [
        {'@type': 'AdministrativeArea', name: 'Greater Sydney'},
        {'@type': 'AdministrativeArea', name: 'Regional New South Wales'},
      ],
    };
  }
  if (code === 'QLD') {
    return {
      '@type': 'AdministrativeArea',
      name: 'Queensland',
      containsPlace: [
        {
          '@type': 'AdministrativeArea',
          name: 'South East Queensland',
          containsPlace: [
            {'@type': 'City', name: 'Brisbane'},
            {'@type': 'City', name: 'Gold Coast'},
            {'@type': 'AdministrativeArea', name: 'Sunshine Coast'},
          ],
        },
        {'@type': 'AdministrativeArea', name: 'Regional Queensland'},
      ],
    };
  }
  if (code === 'WA') {
    return {
      '@type': 'AdministrativeArea',
      name: 'Western Australia',
      containsPlace: [
        {
          '@type': 'AdministrativeArea',
          name: 'Greater Perth',
          containsPlace: [
            {'@type': 'City', name: 'Perth'},
            {'@type': 'City', name: 'Mandurah'},
          ],
        },
        {'@type': 'AdministrativeArea', name: 'Regional Western Australia'},
      ],
    };
  }
  if (code === 'SA') {
    return {
      '@type': 'AdministrativeArea',
      name: 'South Australia',
      containsPlace: [
        {
          '@type': 'AdministrativeArea',
          name: 'Greater Adelaide',
          containsPlace: [
            {'@type': 'City', name: 'Adelaide'},
            {'@type': 'City', name: 'Mount Barker'},
          ],
        },
        {'@type': 'AdministrativeArea', name: 'Regional South Australia'},
      ],
    };
  }
  if (code === 'TAS') {
    return {
      '@type': 'AdministrativeArea',
      name: 'Tasmania',
      containsPlace: [
        {
          '@type': 'AdministrativeArea',
          name: 'Greater Hobart',
          containsPlace: [{'@type': 'City', name: 'Hobart'}],
        },
        {'@type': 'AdministrativeArea', name: 'Regional Tasmania'},
      ],
    };
  }
  if (code === 'ACT') {
    return {
      '@type': 'AdministrativeArea',
      name: 'Canberra',
      containedInPlace: {'@type': 'State', name: 'Australian Capital Territory'},
      containsPlace: [
        {'@type': 'City', name: 'Canberra'},
        {'@type': 'City', name: 'Queanbeyan', containedInPlace: {'@type': 'State', name: 'New South Wales'}},
      ],
    };
  }
  if (code === 'NT') {
    return {
      '@type': 'AdministrativeArea',
      name: 'Northern Territory',
      containsPlace: [
        {
          '@type': 'AdministrativeArea',
          name: 'Greater Darwin',
          containsPlace: [
            {'@type': 'City', name: 'Darwin'},
            {'@type': 'City', name: 'Palmerston'},
          ],
        },
        {'@type': 'AdministrativeArea', name: 'Regional Northern Territory'},
      ],
    };
  }
  return {'@type': 'State', name: 'Victoria'};
}

function areaContained(area) {
  if (area.state === 'NSW') {
    const parent = NSW_REGIONS.includes(area.region) ? 'Greater Sydney' : 'Regional New South Wales';
    return {'@type': 'AdministrativeArea', name: area.region, containedInPlace: {'@type': 'AdministrativeArea', name: parent, containedInPlace: {'@type': 'State', name: 'New South Wales'}}};
  }
  if (area.state === 'QLD') {
    const parent = QLD_REGIONS.includes(area.region) ? 'South East Queensland' : 'Regional Queensland';
    return {'@type': 'AdministrativeArea', name: area.region, containedInPlace: {'@type': 'AdministrativeArea', name: parent, containedInPlace: {'@type': 'State', name: 'Queensland'}}};
  }
  if (area.state === 'WA') {
    const parent = WA_REGIONS.includes(area.region) ? 'Greater Perth' : 'Regional Western Australia';
    return {'@type': 'AdministrativeArea', name: area.region, containedInPlace: {'@type': 'AdministrativeArea', name: parent, containedInPlace: {'@type': 'State', name: 'Western Australia'}}};
  }
  if (area.state === 'SA') {
    const parent = SA_REGIONS.includes(area.region) ? 'Greater Adelaide' : 'Regional South Australia';
    return {'@type': 'AdministrativeArea', name: area.region, containedInPlace: {'@type': 'AdministrativeArea', name: parent, containedInPlace: {'@type': 'State', name: 'South Australia'}}};
  }
  if (area.state === 'TAS') {
    if (TAS_REGIONS.includes(area.region)) return {'@type': 'AdministrativeArea', name: area.region, containedInPlace: {'@type': 'State', name: 'Tasmania'}};
    return {'@type': 'AdministrativeArea', name: area.region, containedInPlace: {'@type': 'AdministrativeArea', name: 'Regional Tasmania', containedInPlace: {'@type': 'State', name: 'Tasmania'}}};
  }
  if (area.state === 'ACT') return {'@type': 'AdministrativeArea', name: area.region, containedInPlace: {'@type': 'AdministrativeArea', name: 'Canberra', containedInPlace: {'@type': 'State', name: 'Australian Capital Territory'}}};
  if (area.state === 'NT') {
    const parent = NT_REGIONS.includes(area.region) ? 'Greater Darwin' : 'Regional Northern Territory';
    return {'@type': 'AdministrativeArea', name: area.region, containedInPlace: {'@type': 'AdministrativeArea', name: parent, containedInPlace: {'@type': 'State', name: 'Northern Territory'}}};
  }
  return {'@type': 'AdministrativeArea', name: area.region, containedInPlace: {'@type': 'State', name: 'Victoria'}};
}

function canonicalUrl(path) {
  if (path === '/') return `${SITE}/`;
  return SITE + path;
}

function sortClinics(clinics) {
  return rankClinics(clinics, null);
}

function maxDate(dates) {
  return [...dates].sort().at(-1);
}

function reportHref(clinic) {
  const subject = `Listing correction: ${clinic.name}`;
  const body = `Clinic: ${clinic.name}\nListing ID: ${clinic.id}\n\nWhat needs correcting?\n\nSource or supporting details:\n`;
  return `mailto:hello@vetafterhours.au?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function withPeriod(text) {
  const trimmed = String(text ?? '').trim();
  if (!trimmed) return '';
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function joinAnd(items) {
  if (items.length <= 1) return items[0] || '';
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;
}

function article(label) {
  return /^[aeiou]/i.test(label) ? 'an' : 'a';
}

function lowerFirst(value) {
  return value.charAt(0).toLowerCase() + value.slice(1);
}

function xmlEscape(value) {
  return String(value).replace(/[&<>'"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'}[c]));
}

function replaceOnce(html, marker, replacement, label) {
  if (!html.includes(marker)) throw new Error(`Missing ${label}`);
  return html.replace(marker, replacement);
}
