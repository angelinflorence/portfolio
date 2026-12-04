const tools = document.querySelector('.pub-tools');
const buttons = [...tools.querySelectorAll('[data-filter]')];
const search = document.querySelector('#paper-search');
const papers = [...document.querySelectorAll('.paper')];
const count = document.querySelector('#result-count');
let filter = 'all';

function updatePapers() {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const paper of papers) {
    const text = paper.textContent.toLowerCase();
    const matchesType = filter === 'all' || paper.dataset.type === filter;
    paper.hidden = !matchesType || !terms.every(term => text.includes(term));
    if (!paper.hidden) visible += 1;
  }
  count.textContent = visible === 0
    ? 'No publications found. Try a different search or filter.'
    : `${visible} ${visible === 1 ? 'publication' : 'publications'}`;
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    updatePapers();
  });
}
search.addEventListener('input', updatePapers);
tools.hidden = false;
count.hidden = false;
updatePapers();
