/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-cover.
 * Source: https://ieu-brochures.ie.edu/.career-report-2024 (InDesign flipbook).
 * The career-report-spreads transformer rebuilds each spread as semantic HTML and emits this block
 * as a placeholder: div.cr-block--hero-cover > div.cr-row > div.cr-cell (one row per block row, one
 * cell per block column; optional data-options = variant classes). This parser turns it into the Hero Cover block table.
 */
export default function parse(element, { document }) {
  const rows = [...element.children].filter((r) => r.classList.contains('cr-row'));
  const cells = rows.map((row) => [...row.children]
    .filter((c) => c.classList.contains('cr-cell'))
    .map((cell) => [...cell.childNodes]));
  if (!cells.length) {
    element.remove();
    return;
  }
  // optional variant classes from the recipe, e.g. data-options="boxed" -> "Hero Cover (boxed)"
  const options = (element.getAttribute('data-options') || '').trim();
  const name = options ? `Hero Cover (${options.split(/\s+/).join(', ')})` : 'Hero Cover';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
