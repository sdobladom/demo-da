/* eslint-disable */
// Spread 8 — Employment by Sector, sector details (pages 17-18): heading, 8 expandable sectors,
// footnotes. Each sector is a state of an InDesign multi-state object (left page _idContainer1763,
// right page _idContainer2141; _idContainer2308 is a duplicate of 1763). A state holds the title,
// a scrollable box of lists, a photo and "Some of this year's recruiters" logos. The hidden
// "Marketing" state has no visible trigger in the source and is skipped.
import { spacedParas } from './spread-07.js';

const SUBHEAD = /^(IEU students in this sector studied|Some positions include|Some locations include|Top locations|Some nationalities working in this sector|Top 5 nationalities ?working in this sector)$/i;
const RECRUITERS = /^Some of this year.s recruiters:?$/i;
const LOGO_NAMES = {
  PricewaterhouseCoopers_Logo: 'PwC',
  'Repsol-Logo': 'Repsol',
  KraftHeinz: 'Kraft Heinz',
  'logo-Lexinter_small': 'Lexinter',
  'cropped-SA_Logo-with-Tagline_ENG': 'SA',
  EEAS_Logo: 'European External Action Service (EEAS)',
};

/** Builds [title cell, panel cell] for one multi-state object state. */
export function sectorPanel(h, state, title) {
  const panel = [];
  const imgs = [...new Set(h.imgSrcs(state))];
  const file = (u) => decodeURIComponent(u.split('/').pop());
  const photos = imgs.filter((u) => /^(IMG_|170A)/i.test(file(u)));
  const logos = imgs.filter((u) => !photos.includes(u) && !/^\d+\.(png|webp|jpe?g)$/i.test(file(u)));
  if (photos[0]) panel.push(h.p(h.img(photos[0], title.replace(/\*/g, ''))));

  // paragraphs of the state, without the title and consecutive duplicates
  const titleKey = h.slug(title.replace(/\*/g, ''));
  const ps = spacedParas(h, state).filter((t, i, a) => t !== a[i - 1]);
  let list = null;
  const notes = [];
  ps.forEach((t) => {
    if (h.slug(t.replace(/\*/g, '')) === titleKey || titleKey.startsWith(h.slug(t))) return;
    if (RECRUITERS.test(t)) return;
    if (/^\*/.test(t)) { notes.push(t); return; }
    if (SUBHEAD.test(t)) {
      panel.push(h.h(4, t.replace(/nationalitiesworking/, 'nationalities working')));
      list = h.el('ul');
      panel.push(list);
      return;
    }
    if (list) list.append(h.el('li', null, t));
    else panel.push(h.p(t));
  });
  // recruiter logos exported as glyph fragments cannot be kept; keep the heading only with real logos
  if (logos.length) {
    panel.push(h.h(4, 'Some of this year’s recruiters'));
    panel.push(h.p(logos.map((u) => {
      const base = file(u).replace(/(\.svg)?\.(webp|png|jpe?g)$/i, '').replace(/\.wine$/, '');
      return h.img(u, LOGO_NAMES[base] || base.replace(/[-_]+/g, ' '));
    })));
  }
  notes.forEach((t) => panel.push(h.p(h.em(t))));
  return [[h.p(title)], panel];
}

const SECTORS = [
  ['_idContainer1763', 'Finance', '_idContainer1541'],
  ['_idContainer1763', 'Consulting', '_idContainer1556'],
  ['_idContainer1763', 'Diversified Industries', '_idContainer1557'],
  ['_idContainer1763', 'Consumer, Luxury', '_idContainer1591'],
  ['_idContainer2141', 'Technology', '_idContainer1540'],
  ['_idContainer2141', 'Legal Services', '_idContainer1555'],
  ['_idContainer2141', 'Architecture', '_idContainer1542'],
  ['_idContainer2141', 'Global Impact', '_idContainer1539'],
];

export default function spread08(h) {
  const rows = SECTORS.map(([mso, stateName, titleId]) => {
    const state = h.$(`[data-idgenobjectstate="${stateName}"]`, h.byId(mso));
    return sectorPanel(h, state, spacedParas(h, titleId).join(' '));
  });
  return [
    h.h(2, spacedParas(h, '_idContainer1554').join(' ')),
    h.block('accordion-plus', rows),
    ...spacedParas(h, '_idContainer1764').map((t) => h.p(h.em(t))),
    ...spacedParas(h, '_idContainer2309').map((t) => h.p(h.em(t))),
  ];
}
