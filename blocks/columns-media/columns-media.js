import { createOptimizedPicture, toClassName } from '../../scripts/aem.js';

function optimizeImages(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}

const SOCIAL_HOST = /(^|\.)(facebook|twitter|x|linkedin|youtube|tiktok|instagram)\.com$/i;

/** Path of a page without its trailing "index" (`/index` and `/` are the same page). */
const pagePath = (pathname) => pathname.replace(/\/index(\.html)?$/, '/').replace(/\.html$/, '');

/** The home page, wherever the site is previewed from (`/`, `/index`, `/content/index`). */
const isHome = (pathname) => pathname === '/' || /\/index(\.html)?$/.test(pathname);

/**
 * A link to a place in this page. Authored as `#anchor`; once the content has been through the
 * authoring tools such links can lose the hash and point at the page itself (`/` on the home page),
 * so a link to this very page counts too.
 */
function isSamePageAnchor(a) {
  const url = new URL(a.href, window.location.href);
  return url.origin === window.location.origin
    && (pagePath(url.pathname) === pagePath(window.location.pathname)
      || (isHome(url.pathname) && isHome(window.location.pathname)))
    && (!!url.hash || !url.search);
}

function isSocialLink(a) {
  const url = new URL(a.href, window.location.href);
  return SOCIAL_HOST.test(url.hostname) || /podcast/i.test(url.pathname);
}

/**
 * Resolve an in-page anchor. Falls back to a heading whose auto-generated id
 * matches the slug of the hash, so TOC links survive small id differences.
 */
function findAnchorTarget(hash, text) {
  const headings = [...document.querySelectorAll('main h1, main h2, main h3')];
  const id = decodeURIComponent((hash || '').replace(/^#/, ''));
  if (id) {
    const direct = document.getElementById(id);
    if (direct) return direct;
    const slug = toClassName(id);
    const found = headings.find((h) => h.id === slug || toClassName(h.textContent) === slug);
    if (found) return found;
  }
  // a link without its anchor: the heading that carries the link text
  const label = toClassName(text || '');
  if (!label) return null;
  return headings.find((h) => toClassName(h.textContent) === label)
    || headings.find((h) => toClassName(h.textContent).includes(label)) || null;
}

function decorateAnchors(block) {
  block.querySelectorAll('a[href]').forEach((a) => {
    if (!isSamePageAnchor(a)) return;
    const url = new URL(a.href, window.location.href);
    a.classList.add('columns-media-anchor');
    a.addEventListener('click', (e) => {
      const target = findAnchorTarget(url.hash, a.textContent.trim());
      if (!target) {
        if (!url.hash) e.preventDefault(); // the page itself: don't reload it
        return;
      }
      e.preventDefault();
      // report pages: turn to the page (section) that holds the target
      (target.closest('main > .section') || target).scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'start' });
      window.history.pushState(null, '', `#${target.id || url.hash.slice(1)}`);
    });
  });
}

/**
 * Tag lists by role so CSS can style them: plain text lists (no links), in-page
 * TOC rows, social icons, or (default) outlined pills.
 */
function classifyLists(col) {
  col.querySelectorAll('ul, ol').forEach((list) => {
    const links = [...list.querySelectorAll('a[href]')];
    if (!links.length) {
      list.classList.add('columns-media-plain');
      col.classList.add('columns-media-col-list');
      return;
    }
    if (links.every(isSamePageAnchor)) {
      list.classList.add('columns-media-toc');
      col.classList.add('columns-media-col-toc');
    } else if (links.every(isSocialLink)) {
      list.classList.add('columns-media-social');
      col.classList.add('columns-media-col-social');
    }
  });
}

/**
 * Group text into blocks that each start at a bold-only label paragraph
 * (e.g. campus addresses), so groups can sit side by side.
 */
function groupLabelledParagraphs(col) {
  const isLabel = (el) => el.tagName === 'P'
    && el.querySelector('strong, b')
    && el.textContent.trim() === el.querySelector('strong, b').textContent.trim();
  const children = [...col.children];
  if (children.filter(isLabel).length < 2 || !isLabel(children[0])) return;
  let group;
  children.forEach((child) => {
    if (isLabel(child)) {
      group = document.createElement('div');
      group.className = 'columns-media-group';
      col.append(group);
    }
    group.append(child);
  });
  col.classList.add('columns-media-col-groups');
}

/**
 * Columns with media: two-column rows (heading + image | link list / text).
 * @param {Element} block
 */
export default function decorate(block) {
  const firstRow = block.firstElementChild;
  const cols = firstRow ? firstRow.children.length : 0;
  block.classList.add(`columns-media-${cols}-cols`);

  [...block.children].forEach((row) => {
    row.classList.add('columns-media-row');
    [...row.children].forEach((col) => {
      col.classList.add('columns-media-col');
      const pic = col.querySelector('picture');
      if (pic) {
        col.classList.add('columns-media-has-img');
        const wrapper = pic.parentElement;
        if (wrapper && wrapper !== col && !wrapper.textContent.trim()) {
          wrapper.classList.add('columns-media-img');
        }
        if (!col.textContent.trim()) col.classList.add('columns-media-img-col');
      }
      const links = col.querySelectorAll('a');
      const lists = col.querySelectorAll('ul, ol');
      if (lists.length && links.length) {
        lists.forEach((l) => l.classList.add('columns-media-links'));
      }
      classifyLists(col);
      groupLabelledParagraphs(col);
    });
  });

  decorateAnchors(block);
  optimizeImages(block);
}
