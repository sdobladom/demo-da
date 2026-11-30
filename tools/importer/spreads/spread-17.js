/* eslint-disable */
// Spread 17 — Sustainability Corner 1 (pages 35-36): heading, roles list, locations list,
// 14 company logos | "An Inside Look at Aire Verde" intro, founder profile card, Aire Verde logo.
import { profileRow } from './spread-13.js';

// Logo grid in visual order (4 per row). Some logos are drawn from dozens of tiny glyph
// images in the source; those have no single image, so they become text logos (company name).
const LOGOS = [
  [null, 'Green Energy Consumers Alliance'], // _idContainer3260 (glyph composite)
  ['_idContainer3194', 'Astara'],
  [null, 'EY'], // _idContainer3197 (glyph composite)
  ['_idContainer3225', 'Santander'],
  [null, 'World Economic Forum'], // _idContainer3224 (glyph composite)
  ['_idContainer3198', 'Brambles'],
  ['_idContainer3191', 'Meteco'],
  ['_idContainer3193', 'Natra'],
  ['_idContainer3189', 'Food and Agriculture Organization of the United Nations'],
  ['_idContainer3190', 'Ocean Born'],
  ['_idContainer3192', 'Credibl'],
  [null, 'Xcalibur Smart Mapping'], // _idContainer3289 (glyph composite)
  [null, 'Greenalia'], // _idContainer3315 (glyph composite)
  [null, 'Cubro'], // _idContainer3267 (glyph composite)
];

export default function spread17(h) {
  const logos = LOGOS.map(([id, name]) => {
    const image = id ? h.imgFrom(id, name) : null;
    return [image || name];
  });
  const [eyebrow, title] = h.paras('_idContainer3338');
  return [
    h.h(2, h.text('_idContainer3180')),
    h.h(3, h.text('_idContainer3181')),
    h.ul(h.paras('_idContainer3188')),
    h.h(3, h.text('_idContainer3183')),
    h.ul(['_idContainer3184', '_idContainer3185', '_idContainer3186', '_idContainer3187'].map((id) => h.text(id))),
    h.h(3, h.text('_idContainer3182')),
    h.block('cards-logo-grid', logos),
    h.p(eyebrow),
    h.h(3, title),
    ...h.paras('_idContainer3339').map((t) => h.p(h.strong(t))),
    h.block('cards-profile', [profileRow(h, '_idContainer3326', '_idContainer3325', '_idContainer3337')]),
    h.p(h.imgFrom('_idContainer3340', 'Aire Verde')),
  ];
}
