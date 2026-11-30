function parsePercent(text) {
  const m = text.replace(/\u00a0/g, ' ').match(/(-?\d+(?:[.,]\d+)?)\s*%/);
  if (!m) return null;
  return parseFloat(m[1].replace(',', '.'));
}

/**
 * Moves a cell's content into the item body. Bare text cells (no block-level
 * children) are wrapped in a paragraph so value and label stay separate.
 */
function appendCell(body, cell) {
  if (!cell.textContent.trim() && !cell.querySelector('img, picture')) return;
  const hasBlocks = [...cell.children].some((el) => !['A', 'STRONG', 'EM', 'B', 'I', 'SPAN', 'BR', 'SUP', 'SUB'].includes(el.tagName));
  if (hasBlocks) {
    body.append(...cell.childNodes);
  } else {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    body.append(p);
  }
}

/**
 * Cards bar chart: each row holds a % value and a label. Each bar is sized from
 * its value relative to the largest value in the block (--bar-scale, 0..1) and
 * to 100 (--bar-percent).
 *
 * Two looks:
 * - share (values are parts of one whole, sum <= 100): bars sized by --bar-scale;
 *   vertical when the block is wide, horizontal when narrow (split sections, mobile).
 * - progress (independent rates, sum > 100, or authored "progress" class): rounded
 *   bars on a 0-100 track; hovering, focusing or clicking a bar shows its value and
 *   label in the header above the bars.
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-bar-chart-list';
  ul.setAttribute('role', 'list');
  const items = [];

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-bar-chart-item';
    const body = document.createElement('div');
    body.className = 'cards-bar-chart-text';
    [...row.children].forEach((cell) => appendCell(body, cell));
    if (!body.textContent.trim()) return;

    let value = null;
    const valueEl = [...body.children].find((el) => {
      value = parsePercent(el.textContent);
      return value !== null;
    });
    if (valueEl) {
      valueEl.classList.add('cards-bar-chart-value');
      [...body.children].filter((el) => el !== valueEl).forEach((el) => el.classList.add('cards-bar-chart-label'));
    } else {
      value = parsePercent(body.textContent);
    }

    const bar = document.createElement('div');
    bar.className = 'cards-bar-chart-bar';
    bar.setAttribute('aria-hidden', 'true');
    const fill = document.createElement('span');
    fill.className = 'cards-bar-chart-fill';
    bar.append(fill);

    li.append(body, bar);
    ul.append(li);
    items.push({
      li, body, bar, valueEl, value: value ?? 0,
    });
  });

  const max = Math.max(...items.map((i) => i.value), 0) || 100;
  items.forEach(({ li, value }, idx) => {
    const pct = Math.max(0, Math.min(value, 100));
    li.style.setProperty('--bar-percent', `${pct}%`);
    li.style.setProperty('--bar-scale', (Math.max(0, value) / max).toFixed(4));
    li.dataset.value = value;
    li.dataset.index = idx;
  });

  const sum = items.reduce((acc, i) => acc + Math.max(0, i.value), 0);
  const progress = block.classList.contains('progress')
    || (!block.classList.contains('share') && sum > 100.5);
  block.classList.add(progress ? 'cards-bar-chart-progress' : 'cards-bar-chart-share');

  if (!progress || !items.length) {
    block.replaceChildren(ul);
    return;
  }

  // progress look: header showing the active item, bars as toggle buttons
  const detail = document.createElement('div');
  detail.className = 'cards-bar-chart-detail';
  detail.setAttribute('aria-hidden', 'true');
  const detailLabel = document.createElement('p');
  detailLabel.className = 'cards-bar-chart-detail-label';
  const detailValue = document.createElement('p');
  detailValue.className = 'cards-bar-chart-detail-value';
  detail.append(detailLabel, detailValue);

  const uid = `cards-bar-chart-${Math.random().toString(36).slice(2, 8)}`;
  items.forEach(({ li, body, bar }, idx) => {
    body.id = `${uid}-${idx}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = bar.className;
    button.setAttribute('aria-labelledby', body.id);
    button.setAttribute('aria-pressed', 'false');
    button.append(...bar.childNodes);
    li.replaceChild(button, bar);
  });

  const setActive = (idx) => {
    items.forEach(({ li, valueEl, body }, i) => {
      const active = i === idx;
      li.classList.toggle('active', active);
      li.querySelector('.cards-bar-chart-bar').setAttribute('aria-pressed', active);
      if (active) {
        detailValue.textContent = valueEl ? valueEl.textContent.trim() : `${items[i].value}%`;
        const labels = [...body.querySelectorAll('.cards-bar-chart-label')];
        const nodes = labels.flatMap((l) => [...l.childNodes].map((n) => n.cloneNode(true)));
        detailLabel.replaceChildren(...nodes);
      }
    });
  };

  const onEvent = (e) => {
    const li = e.target.closest('.cards-bar-chart-item');
    if (!li || !e.target.closest('.cards-bar-chart-bar')) return;
    setActive(Number(li.dataset.index));
  };
  ul.addEventListener('mouseover', onEvent);
  ul.addEventListener('focusin', onEvent);
  ul.addEventListener('click', onEvent);

  setActive(0);
  block.replaceChildren(detail, ul);
}
