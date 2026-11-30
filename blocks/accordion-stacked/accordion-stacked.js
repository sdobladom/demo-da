let instance = 0;

/**
 * Accordion stacked: rows of [title | panel]. The first item is open by
 * default and only one item is open at a time; the open item cannot be
 * collapsed to nothing (stacked-card behaviour).
 * @param {Element} block
 */
export default function decorate(block) {
  instance += 1;
  const group = `accordion-stacked-${instance}`;
  const items = [];

  [...block.children].forEach((row, idx) => {
    const [label, body] = row.children;
    if (!label || !label.textContent.trim()) {
      row.remove();
      return;
    }
    const summary = document.createElement('summary');
    summary.className = 'accordion-stacked-item-label';
    summary.append(...label.childNodes);

    const panel = body || document.createElement('div');
    panel.className = 'accordion-stacked-item-body';
    panel.id = `${group}-panel-${idx}`;

    const details = document.createElement('details');
    details.className = 'accordion-stacked-item';
    details.setAttribute('name', group);
    details.append(summary, panel);
    row.replaceWith(details);
    items.push(details);
  });

  if (!items.length) return;
  items[0].open = true;

  // stat panels ("<strong>390</strong> Students"): big number + label, side by side
  const isStat = (p) => {
    const strong = p.querySelector('strong');
    return strong && /^[\d.,%+-]+$/.test(strong.textContent.trim())
      && p.textContent.trim().startsWith(strong.textContent.trim());
  };
  const bodies = items.map((d) => d.querySelector('.accordion-stacked-item-body'));
  bodies.forEach((body) => {
    const paras = [...body.querySelectorAll('p')];
    if (paras.length && paras.every(isStat)) body.classList.add('accordion-stacked-item-body-stats');
  });
  if (bodies.every((body) => body.classList.contains('accordion-stacked-item-body-stats'))) {
    block.classList.add('stats');
  }

  items.forEach((details) => {
    details.querySelector('summary').addEventListener('click', (e) => {
      e.preventDefault();
      if (details.open) return;
      items.forEach((d) => { d.open = d === details; });
    });
  });
}
