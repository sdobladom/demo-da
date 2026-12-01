import { createOptimizedPicture } from '../../scripts/aem.js';

let instance = 0;

function isBoldOnly(el) {
  const strong = el.querySelector('strong, b');
  return !!strong && strong.textContent.trim() === el.textContent.trim();
}

function isQuote(el) {
  return el.tagName === 'BLOCKQUOTE' || /^[“"«]/.test(el.textContent.trim());
}

/**
 * Builds the quote dialog (source: flipbook "Pop-up_quote" lightbox): a white modal with
 * the quote in serif and the person's name/degree/role underneath.
 * @param {string} id
 * @param {Element[]} quoteParts
 * @param {Element[]} citeParts
 * @returns {HTMLDialogElement}
 */
function buildQuoteDialog(id, quoteParts, citeParts) {
  const dialog = document.createElement('dialog');
  dialog.className = 'cards-profile-quote';
  dialog.id = id;

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'cards-profile-quote-close';
  close.setAttribute('aria-label', 'Close quote');

  const panel = document.createElement('div');
  panel.className = 'cards-profile-quote-panel';
  const text = document.createElement('div');
  text.className = 'cards-profile-quote-text';
  quoteParts.forEach((q) => text.append(q));
  panel.append(text);

  if (citeParts.length) {
    const cite = document.createElement('div');
    cite.className = 'cards-profile-quote-cite';
    citeParts.forEach((el) => {
      const clone = el.cloneNode(true);
      clone.removeAttribute('id');
      cite.append(clone);
    });
    const name = cite.querySelector('.cards-profile-name');
    if (name) {
      name.id = `${id}-name`;
      dialog.setAttribute('aria-labelledby', name.id);
    }
    panel.append(cite);
  }

  dialog.append(close, panel);
  return dialog;
}

/**
 * Cards profile: rows of [portrait | name (bold), degree, role at company,
 * optional quote]. A quote (blockquote or paragraph starting with a quote
 * mark) is hidden behind a "+" toggle that opens it in a modal dialog.
 * @param {Element} block
 */
export default function decorate(block) {
  instance += 1;
  const ul = document.createElement('ul');
  ul.className = 'cards-profile-list';
  [...block.children].forEach((row, rowIdx) => {
    if (!row.textContent.trim() && !row.querySelector('picture')) return;
    const li = document.createElement('li');
    li.className = 'cards-profile-card';
    [...row.children].forEach((cell) => {
      if (cell.querySelector('picture') && !cell.textContent.trim()) {
        cell.className = 'cards-profile-card-image';
        li.append(cell);
        return;
      }
      if (!cell.textContent.trim()) return;
      cell.className = 'cards-profile-card-body';
      const parts = [...cell.children];
      const nameIdx = parts.findIndex(isBoldOnly);
      const quoteParts = parts.filter((el, idx) => idx > Math.max(nameIdx, 0) && isQuote(el));
      parts.forEach((el, idx) => {
        if (quoteParts.includes(el)) return;
        if (idx === nameIdx) el.classList.add('cards-profile-name');
        // degree/company line: right after the name, unless it is the only plain role line
        else if (nameIdx !== -1 && idx === nameIdx + 1
          && (parts.length > nameIdx + 2 || isBoldOnly(el))) el.classList.add('cards-profile-degree');
        else el.classList.add('cards-profile-role');
      });
      li.append(cell);

      if (quoteParts.length) {
        const id = `cards-profile-${instance}-quote-${rowIdx}`;
        const citeParts = parts.filter((el) => !quoteParts.includes(el));
        const dialog = buildQuoteDialog(id, quoteParts, citeParts);
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'cards-profile-toggle';
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-controls', id);
        toggle.setAttribute('aria-haspopup', 'dialog');
        toggle.setAttribute('aria-label', 'Show quote');
        li.classList.add('cards-profile-has-quote');
        li.append(toggle, dialog);
      }
    });
    ul.append(li);
  });

  // one delegated handler for all toggles, close buttons and backdrop clicks
  block.addEventListener('click', (e) => {
    const toggle = e.target.closest('.cards-profile-toggle');
    if (toggle) {
      const dialog = block.querySelector(`#${toggle.getAttribute('aria-controls')}`);
      if (!dialog || dialog.open) return;
      dialog.showModal();
      toggle.setAttribute('aria-expanded', 'true');
      toggle.closest('li').classList.add('is-quote-open');
      return;
    }
    const dialog = e.target.closest('.cards-profile-quote');
    // a click on the dialog box itself (not its panel) is a click on the backdrop
    if (dialog && (e.target === dialog || e.target.closest('.cards-profile-quote-close'))) {
      dialog.close();
    }
  });

  // 'close' fires for close button, backdrop and Escape; dialog returns focus to the toggle
  ul.querySelectorAll('.cards-profile-quote').forEach((dialog) => {
    dialog.addEventListener('close', () => {
      const li = dialog.closest('li');
      li.classList.remove('is-quote-open');
      li.querySelector('.cards-profile-toggle')?.setAttribute('aria-expanded', 'false');
    });
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '500' }]));
  });
  block.replaceChildren(ul);
}
