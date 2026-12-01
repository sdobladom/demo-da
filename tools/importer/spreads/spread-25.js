/* eslint-disable */
// Spread 25 — Back cover (pages 51-52): H2 | columns-media
//   row 1: [photo | Talent & Careers, blog, e-mail links]
//   row 2: [social links + @goingtoieu + disclaimer | two campus addresses with phone links]
//   Row 2 is the site footer (the source flipbook has no footer): it is written as the separate
//   /footer document (a columns-media block), not into the page.

/** Target of a viewer button: goToDestination('https://...') or openNewTab param (mailto:/tel:). */
function target(h, id) {
  const act = h.actions(id).join(' ').replace(/&quot;/g, '"');
  const param = act.match(/"param":\s*"((?:mailto|tel|https?):[^"]+)"/);
  if (param) return param[1];
  const dest = act.match(/goToDestination\('(https?:[^']+)'/);
  return dest ? dest[1] : null;
}

/** Strips tracking query strings (HubSpot __hstc etc.). */
const clean = (u) => (u && /[?&]__hs/.test(u) ? u.split('?')[0] : u);

const PILLS = [
  ['_idContainer4511', 'Talent & Careers'],
  ['_idContainer4502', 'Check out our blog'],
  ['_idContainer4520', null], // university@ie.edu
  ['_idContainer4529', null], // recruit@ie.edu
];
const SOCIAL = [
  ['_idContainer4471', 'Facebook'],
  ['_idContainer4481', 'X'],
  ['_idContainer4462', 'LinkedIn'],
  ['_idContainer4468', 'YouTube'],
  ['_idContainer4465', 'TikTok'],
  ['_idContainer4478', 'Podcast'],
  ['_idContainer4459', 'Instagram'],
];
const CAMPUSES = [ // [address, phone button]
  ['_idContainer4493', '_idContainer4538'], // Segovia
  ['_idContainer4492', '_idContainer4547'], // Madrid
];

export default function spread25(h) {
  const label = (id) => h.ws(h.text(h.normal(id)));
  const pills = PILLS.map(([id, text]) => {
    const href = clean(target(h, id));
    return href ? h.a(href, text || label(id)) : null;
  }).filter(Boolean);

  const social = SOCIAL.map(([id, text]) => {
    const href = target(h, id);
    return href ? h.a(href, text) : null;
  }).filter(Boolean);
  const insta = SOCIAL.find(([, t]) => t === 'Instagram');
  const handle = label(insta[0]);

  const campuses = CAMPUSES.flatMap(([addr, phone]) => {
    const [name, ...lines] = h.paras(addr);
    const tel = target(h, phone);
    return [
      h.p(h.strong(name)),
      h.p(...lines.flatMap((l, i) => (i ? [h.br(), l] : [l]))),
      tel ? h.p(h.a(tel, label(phone))) : null,
    ];
  });

  h.fragment('/footer', [
    h.block('columns-media', [[
      [h.ul(social), handle ? h.p(h.a(target(h, insta[0]), handle)) : null, h.p(h.text('_idContainer4446'))],
      campuses,
    ]]),
  ]);

  return [
    h.h(2, h.text('_idContainer4444')),
    h.block('columns-media', [
      [h.imgFrom('_idContainer4445', 'IE University graduates celebrating on campus'), h.ul(pills)],
    ]),
  ];
}
