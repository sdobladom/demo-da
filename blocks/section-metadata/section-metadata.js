import { readBlockConfig, toClassName } from '../../scripts/aem.js';
import { splitColumns } from '../../scripts/split-columns.js';

/**
 * Section Metadata: applies the authored section options to the parent section and removes
 * itself. `style` becomes section classes (comma separated, e.g. "dark-blue, split");
 * any other key becomes a data attribute on the section.
 * @param {Element} block
 */
export default function decorate(block) {
  const section = block.closest('.section');
  const config = readBlockConfig(block);
  if (section) {
    Object.entries(config).forEach(([key, value]) => {
      if (key === 'style') {
        `${value}`.split(',').map((s) => toClassName(s.trim())).filter(Boolean)
          .forEach((cls) => section.classList.add(cls));
      } else {
        section.dataset[toClassName(key).replace(/-([a-z])/g, (m, c) => c.toUpperCase())] = value;
      }
    });
  }
  const wrapper = block.parentElement;
  block.remove();
  if (wrapper && wrapper.classList.contains('section-metadata-wrapper') && !wrapper.children.length) {
    wrapper.remove();
  }
  if (section) splitColumns(section);
}
