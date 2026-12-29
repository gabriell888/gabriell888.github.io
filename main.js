// Singapore time, regardless of the visitor’s time zone.
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
function updateClock() {
  document.getElementById('clock').textContent = localTime.format(new Date()) + ' SGT';
}
updateClock();
setInterval(updateClock, 15000);

const cards = [...document.querySelectorAll('.card')];
const filters = document.querySelector('.filters');
filters.hidden = false;
filters.addEventListener('click', e => {
  const selected = e.target.closest('button');
  if (!selected) return;
  const kind = selected.dataset.filter;
  for (const button of filters.children) button.setAttribute('aria-pressed', button === selected);
  for (const card of cards) card.hidden = kind !== 'all' && card.dataset.kind !== kind;
});

// Keep the full articles in the page when native dialogs aren't available.
const dialog = document.querySelector('dialog');
if (typeof dialog.showModal === 'function') {
  document.documentElement.classList.add('js');
  for (const card of cards) {
    const trigger = card.querySelector('.open');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', 'Read about ' + card.querySelector('h3').textContent.trim());
    trigger.addEventListener('click', e => {
      e.preventDefault();
      dialog.querySelector('.meta').replaceChildren(...card.querySelector('.meta').cloneNode(true).childNodes);
      dialog.querySelector('h2').textContent = card.querySelector('h3').textContent.trim();
      const art = card.querySelector('img').cloneNode(true);
      art.loading = 'eager';
      dialog.querySelector('.picture').replaceChildren(art);
      dialog.querySelector('.copy').replaceChildren(...card.querySelector('.story').cloneNode(true).childNodes);
      document.documentElement.classList.add('reading');
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
  dialog.querySelector('.cancel').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => document.documentElement.classList.remove('reading'));
}
