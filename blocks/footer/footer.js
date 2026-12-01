import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * The footer fragment holds the bottom of the report's back cover (social links, handle,
 * disclaimer and campus addresses) as a columns-media block, decorated by loadFragment.
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment: authored path, else /content (local preview), else site root
  const footerMeta = getMetadata('footer');
  const authored = footerMeta ? new URL(footerMeta, window.location).pathname : null;
  let fragment = authored ? await loadFragment(authored) : null;
  if (!fragment) fragment = await loadFragment('/content/footer');
  if (!fragment) fragment = await loadFragment('/footer');

  // decorate footer DOM
  block.textContent = '';
  if (!fragment) return;
  const footer = document.createElement('div');
  footer.className = 'footer-content';
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  block.append(footer);
}
