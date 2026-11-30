/* eslint-disable */
// Spread 4 — Key Employability Facts: employment by region (pages 9-10): heading, subheading,
// world map, "Some destinations include..." country list, caption. Map pins are glyph buttons
// (dropped). The "See full list" popup (https://ieu-brochures.ie.edu/2438332/, added to the snapshot
// by the capture as [data-cr-popup="2438332"]) becomes an accordion-plus item with every country.
export default function spread04(h) {
  const [title, sub] = h.paras('_idContainer1009');
  const countries = ['_idContainer1070', '_idContainer1082', '_idContainer1083'].flatMap((id) => h.paras(id));
  const pop = h.document.querySelector('[data-cr-popup="2438332"]');
  const full = pop ? h.paras(pop).filter((t) => !/^Some destinations/i.test(t)) : [];
  const map = h.imgFrom('_idContainer1008', 'World map of the countries where 2024 graduates work');
  return [
    h.h(2, title),
    h.h(3, sub),
    map && h.p(map),
    h.h(4, h.text('_idContainer1069')),
    h.ul(countries),
    full.length > countries.length && h.block('accordion-plus', [[h.p('See full list'), h.ul(full)]]),
    h.p(h.text('_idContainer1085')),
  ];
}
