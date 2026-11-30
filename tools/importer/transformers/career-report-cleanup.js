/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: career-report cleanup.
 * Source: https://ieu-brochures.ie.edu/.career-report-2024 (assembled flipbook snapshot).
 * Runs after career-report-spreads (which needs the popups) and removes what is not page content:
 * the hidden popup store added by the capture (#cr-popups), viewer chrome left outside the spreads
 * (toolbar, page-turn arrows, cookie banner, overlays), and inline styles/scripts.
 */
const CHROME = [
  '#cr-popups',
  '[data-cr-popup]',
  '#onetrust-consent-sdk',
  '.webpub-topnav-v4',
  '.webpub-pagination',
  '[class*="webpub-pagination__"]',
  '[class*="webpub-lightbox"]',
  '[class*="webpub-search"]',
  '[class*="webpub-share"]',
  'style',
  'link',
  'script',
  'noscript',
  'iframe',
];

export default function transform(hookName, element, payload) {
  if (hookName === 'beforeTransform') {
    WebImporter.DOMUtils.remove(element, CHROME);
  }
  if (hookName === 'afterTransform') {
    WebImporter.DOMUtils.remove(element, ['#cr-popups', '[data-cr-popup]', 'style', 'link', 'script', 'noscript']);
    // helper attributes left by the spread transformer
    element.querySelectorAll('[data-cr-done]').forEach((e) => e.removeAttribute('data-cr-done'));
  }
}
