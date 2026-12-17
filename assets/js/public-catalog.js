/* Read the public catalog directly from the editable language data. */
(() => {
  'use strict';
  // Keep direct local-file preview usable while public links use canonical paths.
  if (location.protocol === 'file:') {
    for (const link of document.querySelectorAll('.site-header a[href]')) {
      const href = link.getAttribute('href');
      if (href && href.endsWith('/')) link.setAttribute('href', href + 'index.html');
    }
  }
  const root = document.getElementById('public-catalog');
  const game = document.getElementById('game');
  const poses = globalThis.DR_POSES;
  if (!root || !game || !poses) return;
  const lang = ['az', 'en', 'ru'].indexOf(game.dataset.lang);
  const categoryNames = {
    vaginal: ['Vaginal', 'Vaginal', 'Вагинальные'],
    anal: ['Anal', 'Anal', 'Анальные'],
    oral: ['Oral', 'Oral', 'Оральные'],
    intimacy: ['Penetrasiyasız yaxınlıq', 'Non-penetrative intimacy', 'Без проникновения']
  };
  const create = (tag, text) => {
    const e = document.createElement(tag);
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const heading = root.parentElement.querySelector('h2');
  heading.textContent += ' · ' + poses.length;
  for (const [key, labels] of Object.entries(categoryNames)) {
    const items = poses.filter(p => p.c === key);
    const details = create('details');
    details.append(create('summary', labels[lang] + ' · ' + items.length));
    const list = create('ul');
    list.className = 'static-catalog';
    for (const p of items) {
      const item = create('li'), image = create('img'), text = create('div');
      image.src = game.dataset.assets + p.image;
      image.alt = p.names[lang];
      image.loading = 'lazy';
      image.width = 210;
      image.height = 112;
      text.append(create('strong', p.names[lang]), create('p', p.desc[lang]));
      item.append(image, text);
      list.append(item);
    }
    details.append(list);
    root.append(details);
  }
})();
