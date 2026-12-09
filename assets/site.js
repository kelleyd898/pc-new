'use strict';
document.querySelectorAll('.js').forEach(el => {el.hidden = false;});
document.querySelector('.print')?.addEventListener('click', () => window.print());
const search = document.querySelector('#search');
if (search) {
  const cards = [...document.querySelectorAll('.card')];
  const buttons = [...document.querySelectorAll('[data-filter]')];
  let topic = 'All topics';
  const normalize = value => value.toLowerCase().replace(/wi[ -]?fi/g, 'wifi').replace(/[’']/g, '');
  function update() {
    const words = normalize(search.value.trim()).split(/\s+/);
    let total = 0;
    for (const card of cards) {
      const matches = words.every(word => normalize(card.textContent).includes(word));
      card.hidden = !matches || (topic !== 'All topics' && card.dataset.topic !== topic);
      if (!card.hidden) total++;
    }
    document.querySelector('#count').textContent = total + (total === 1 ? ' guide' : ' guides');
    document.querySelector('#empty').hidden = total !== 0;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === topic)));
  }
  buttons.forEach(button => button.addEventListener('click', () => { topic = button.dataset.filter; update(); }));
  search.addEventListener('input', update);
  document.querySelector('#clear').addEventListener('click', () => {search.value = ''; topic = 'All topics'; update(); search.focus();});
  update();
}
