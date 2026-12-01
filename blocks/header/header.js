/**
 * Header: a single compact bar (brand on the left, icon tools on the right), as the top bar of
 * the source publication viewer. All content (links, labels, icons) comes from the nav fragment;
 * this script only builds the bar, the share control and the tooltips.
 *
 * Nav fragment sections: 1 = brand (logo link), 2 = tools (list of icon links).
 * A tool link to "#search" opens the search panel (header-search.js); a tool link to "#share"
 * becomes a share button (Web Share API, falling back to copying the link).
 */

import createSearch from './header-search.js';

/**
 * Fetches the nav fragment, metadata-independent: /content first (local preview), then the site
 * root (DA/EDS).
 * @returns {Promise<{html: string, url: string}|null>}
 */
async function fetchNav() {
  let path = '/content/nav.plain.html';
  let resp = await fetch('/content/nav.plain.html');
  if (!resp.ok) {
    path = '/nav.plain.html';
    resp = await fetch('/nav.plain.html');
  }
  if (!resp.ok) return null;
  return { html: await resp.text(), url: new URL(path, window.location.href).href };
}

/** Relative image paths in the fragment are relative to the fragment, not to the page. */
function resolveImages(root, baseUrl) {
  root.querySelectorAll('img[src]').forEach((img) => {
    const src = img.getAttribute('src');
    if (!/^(https?:|data:|\/)/.test(src)) img.src = new URL(src, baseUrl).href;
  });
}

function isExternal(a) {
  try {
    return new URL(a.href, window.location.href).origin !== window.location.origin;
  } catch (e) {
    return false;
  }
}

/** Shares the page, or copies its URL, and announces the result. */
async function sharePage(button, status) {
  const data = { title: document.title, url: window.location.href.split('#')[0] };
  try {
    if (navigator.share) {
      await navigator.share(data);
      return;
    }
    await navigator.clipboard.writeText(data.url);
    status.textContent = 'Link copied';
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    status.textContent = data.url;
  }
  button.classList.add('is-confirmed');
  setTimeout(() => {
    status.textContent = '';
    button.classList.remove('is-confirmed');
  }, 2000);
}

const SEARCH_LABEL = /search|buscador|buscar/i;
const SHARE_LABEL = /share|compartir/i;
const slug = (text) => text.toLowerCase().replace(/[^0-9a-z]+/g, '-').replace(/^-|-$/g, '');

/** The heading of this page a tool label names ("Table of contents"), if any. */
const headingFor = (label) => [...document.querySelectorAll('main :is(h1, h2, h3)')]
  .find((h) => slug(h.textContent) === slug(label));

/**
 * What a tool does: "#search" and "#share" links open the search panel and the share control.
 * Once the nav has been through the authoring tools such links can lose their target and point at
 * the site root ("/"); the tool label then tells what they were.
 */
function toolKind(a, label) {
  const href = a.getAttribute('href') || '';
  if (href === '#search') return 'search';
  if (href === '#share') return 'share';
  if (href.startsWith('#') && href.length > 1) return 'anchor';
  if (href !== '/' && href !== '#') return 'link';
  if (SEARCH_LABEL.test(label)) return 'search';
  if (SHARE_LABEL.test(label)) return 'share';
  if (headingFor(label)) return 'anchor';
  return 'link';
}

/** Turns to the page (section) of the report that holds a heading. */
function goToHeading(heading) {
  const section = heading.closest('main > .section') || heading;
  section.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'start' });
  if (heading.id) window.history.pushState(null, '', `#${heading.id}`);
}

/** Turns one tool list item into a header tool (link, search or share button). */
function buildTool(li, status, block) {
  const a = li.querySelector('a');
  if (!a) return;
  const img = a.querySelector('img');
  const label = (img && img.alt) || a.textContent.trim();
  li.className = 'nav-tool';
  if (img) img.loading = 'eager';
  const kind = toolKind(a, label);

  if (kind === 'search') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'nav-tool-link nav-tool-search';
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-haspopup', 'dialog');
    button.dataset.tooltip = label;
    const icon = img ? img.cloneNode() : null;
    if (img) {
      img.alt = '';
      button.append(img);
    }
    const panel = createSearch(block, { label, icon });
    button.addEventListener('click', () => panel.open(button));
    a.replaceWith(button);
    return;
  }

  if (kind === 'share') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'nav-tool-link nav-tool-share';
    button.setAttribute('aria-label', label);
    button.dataset.tooltip = label;
    if (img) {
      img.alt = '';
      button.append(img);
    }
    button.addEventListener('click', () => sharePage(button, status));
    a.replaceWith(button);
    return;
  }

  a.className = 'nav-tool-link';
  a.setAttribute('aria-label', label);
  a.dataset.tooltip = label;
  if (img) img.alt = '';
  if (isExternal(a)) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
  // in-page tools (table of contents): turn to the page that holds the heading
  if (kind === 'anchor') {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      const id = href.startsWith('#') ? decodeURIComponent(href.slice(1)) : '';
      const heading = (id && document.getElementById(id)) || headingFor(label);
      if (!heading) return;
      e.preventDefault();
      goToHeading(heading);
    });
    return;
  }
  // the "home" tool links to the site root (the report cover): when already there, scroll up
  if (a.getAttribute('href') === '/') {
    a.addEventListener('click', (e) => {
      if (!['/', '/index', '/content/index'].includes(window.location.pathname)) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const fragment = await fetchNav();
  block.textContent = '';
  if (!fragment) return;

  const tmp = document.createElement('div');
  tmp.innerHTML = fragment.html;
  resolveImages(tmp, fragment.url);
  const [brandSection, toolsSection] = [...tmp.children];

  const nav = document.createElement('nav');
  nav.id = 'nav';
  nav.setAttribute('aria-label', 'Main');

  const brand = document.createElement('div');
  brand.className = 'nav-brand';
  const brandLink = brandSection && brandSection.querySelector('a');
  if (brandLink) {
    brandLink.className = 'nav-brand-link';
    const logo = brandLink.querySelector('img');
    if (logo) {
      brandLink.setAttribute('aria-label', logo.alt || 'Home');
      logo.loading = 'eager';
    }
    brand.append(brandLink);
  }

  const tools = document.createElement('div');
  tools.className = 'nav-tools';
  const status = document.createElement('span');
  status.className = 'nav-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const list = toolsSection && toolsSection.querySelector('ul');
  if (list) {
    list.className = 'nav-tools-list';
    [...list.children].forEach((li) => buildTool(li, status, block));
    tools.append(list);
  }
  tools.append(status);

  nav.append(brand, tools);
  const wrapper = document.createElement('div');
  wrapper.className = 'nav-wrapper';
  wrapper.append(nav);
  block.append(wrapper);
}
