import { toClassName } from '../../scripts/aem.js';

let instance = 0;

function select(block, button) {
  block.querySelectorAll('.tabs-pills-tab').forEach((btn) => {
    const active = btn === button;
    btn.setAttribute('aria-selected', active);
    btn.tabIndex = active ? 0 : -1;
  });
  block.querySelectorAll('.tabs-pills-panel').forEach((panel) => {
    panel.setAttribute('aria-hidden', panel.id !== button.getAttribute('aria-controls'));
  });
}

/**
 * Tabs pills: rows of [pill label | panel (h4 + list)]. Renders a pill
 * tablist; one panel visible at a time. Arrow/Home/End keys move focus.
 * @param {Element} block
 */
export default function decorate(block) {
  instance += 1;
  const prefix = `tabs-pills-${instance}`;
  const tablist = document.createElement('div');
  tablist.className = 'tabs-pills-list';
  tablist.setAttribute('role', 'tablist');

  const rows = [...block.children].filter((row) => row.firstElementChild?.textContent.trim());
  [...block.children].filter((row) => !rows.includes(row)).forEach((row) => row.remove());

  rows.forEach((row, i) => {
    const label = row.firstElementChild;
    const id = `${prefix}-${toClassName(label.textContent) || i}-${i}`;

    const panel = document.createElement('div');
    panel.className = 'tabs-pills-panel';
    panel.id = `${id}-panel`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `${id}-tab`);
    panel.setAttribute('aria-hidden', i !== 0);
    [...row.children].slice(1).forEach((cell) => panel.append(...cell.childNodes));

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tabs-pills-tab';
    button.id = `${id}-tab`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-selected', i === 0);
    button.tabIndex = i === 0 ? 0 : -1;
    button.textContent = label.textContent.trim();
    button.addEventListener('click', () => select(block, button));
    tablist.append(button);

    row.replaceWith(panel);
  });

  tablist.addEventListener('keydown', (e) => {
    const buttons = [...tablist.querySelectorAll('.tabs-pills-tab')];
    const idx = buttons.indexOf(document.activeElement);
    if (idx < 0) return;
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = buttons[(idx + 1) % buttons.length];
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = buttons[(idx - 1 + buttons.length) % buttons.length];
    else if (e.key === 'Home') [next] = buttons;
    else if (e.key === 'End') next = buttons[buttons.length - 1];
    if (!next) return;
    e.preventDefault();
    next.focus();
    select(block, next);
  });

  block.prepend(tablist);
}
