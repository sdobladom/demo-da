/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: career-report sections.
 * Source: https://ieu-brochures.ie.edu/.career-report-2024 — one EDS section per flipbook spread
 * (section.cr-spread[data-spread="N"]), as listed in template.sections of page-templates.json.
 * beforeTransform (after block discovery): inserts a section break (<hr>) before every section but
 * the first, and appends a Section Metadata block when the section has a style
 * (e.g. "dark-blue", "dark-blue, split").
 */
export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const { document } = payload;
  const sections = (payload.template && payload.template.sections) || [];
  let first = true;
  sections.forEach((section) => {
    const target = (section.selector || [])
      .map((s) => { try { return element.querySelector(s); } catch (e) { return null; } })
      .find(Boolean);
    if (!target) return;
    if (!first) target.before(document.createElement('hr'));
    first = false;
    if (section.style) {
      const meta = WebImporter.Blocks.createBlock(document, {
        name: 'Section Metadata',
        cells: { style: section.style },
      });
      target.append(meta);
    }
  });
}
