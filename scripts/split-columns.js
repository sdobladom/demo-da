/**
 * Two-column ("split" / "split-N") report sections, shared by the section-metadata block (section
 * options authored as a table) and decorateMain (section options already applied as classes by
 * the delivery pipeline, as on Edge Delivery).
 */

/**
 * "split" / "split-N" section styles (the two pages of a flipbook spread): the first N content
 * groups of the section (default content or block wrappers, N = 1 for plain "split") go into a
 * left column, the rest into a right column. Each column stacks on its own.
 * @param {Element} section
 */
export function splitColumns(section) {
  const style = [...section.classList].find((c) => /^split(-\d+)?$/.test(c));
  if (!style || section.querySelector(':scope > .split-col')) return;
  const n = Number((style.match(/-(\d+)$/) || [0, 1])[1]) || 1;
  const groups = [...section.children];
  if (groups.length < 2) return;
  if (style !== 'split') section.classList.add('split');
  const left = document.createElement('div');
  left.className = 'split-col split-col-left';
  const right = document.createElement('div');
  right.className = 'split-col split-col-right';
  groups.forEach((g, i) => (i < n ? left : right).append(g));
  // a sub-heading that closes the left column introduces the right one ("Our 2024 stats",
  // "Choose your path:"): move it, with the text after it, to the top of the right column
  const last = left.lastElementChild;
  if (right.children.length && last && last.classList.contains('default-content-wrapper')) {
    const headings = [...last.children].filter((el) => /^H[3-4]$/.test(el.tagName));
    const heading = headings[headings.length - 1];
    const after = heading ? [...last.children].slice([...last.children].indexOf(heading)) : [];
    // ...unless it is the subtitle right under the section title (h1/h2)
    const before = heading && heading.previousElementSibling;
    if (heading && before && !/^H[1-2]$/.test(before.tagName)
      && after.every((el) => !el.querySelector('picture') && !/^(UL|OL)$/.test(el.tagName)
        && (el === heading || !/^H[1-6]$/.test(el.tagName)))) {
      const intro = document.createElement('div');
      intro.className = 'default-content-wrapper';
      intro.append(...after);
      right.prepend(intro);
    }
  }
  section.append(left, right);
}

/**
 * Splits every section of main that has a split style (when its classes are already there).
 * @param {Element} main
 */
export default function decorateSplitSections(main) {
  main.querySelectorAll(':scope > .section').forEach(splitColumns);
}
