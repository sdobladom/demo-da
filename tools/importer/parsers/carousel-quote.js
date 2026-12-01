/* eslint-disable */
/* global WebImporter */

/**
 * Parser for carousel-quote.
 * Source: https://ieu-brochures.ie.edu/.career-report-2024 (InDesign flipbook).
 * The career-report-spreads transformer rebuilds each spread as semantic HTML and emits this block
 * as a placeholder: div.cr-block--carousel-quote > div.cr-row > div.cr-cell (one row per block row, one
 * cell per block column; optional data-options = variant classes). This parser turns it into the Carousel Quote block table.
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
  // optional variant classes from the recipe, e.g. data-options="boxed" -> "Carousel Quote (boxed)"
  const options = (element.getAttribute('data-options') || '').trim();
  const name = options ? `Carousel Quote (${options.split(/\s+/).join(', ')})` : 'Carousel Quote';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
