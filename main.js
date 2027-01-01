// Singapore time, regardless of the visitor’s time zone.
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
function updateClock() {
  document.getElementById('clock').textContent = localTime.format(new Date()) + ' SGT';
}
updateClock();
setInterval(updateClock, 15000);

// Keep the full articles in the page when native dialogs aren't available.
const dialog = document.querySelector('dialog');
if (typeof dialog.showModal === 'function') {
  document.documentElement.classList.add('js');
  for (const trigger of document.querySelectorAll('.open')) {
    const card = trigger.closest('article');
    const title = (trigger.querySelector('h3') || trigger).textContent.trim();
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', 'Read about ' + title);
    trigger.addEventListener('click', e => {
      e.preventDefault();
      dialog.querySelector('.meta').replaceChildren(...card.querySelector('.meta').cloneNode(true).childNodes);
      dialog.querySelector('h2').textContent = title;
      const art = card.querySelector('img').cloneNode(true);
      art.loading = 'eager';
      dialog.querySelector('.picture').replaceChildren(art);
      const story = card.querySelector('.story').cloneNode(true);
      story.querySelectorAll('.picture, .meta').forEach(el => el.remove());
      dialog.querySelector('.copy').replaceChildren(...story.childNodes);
      document.documentElement.classList.add('reading');
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
  dialog.querySelector('.cancel').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => document.documentElement.classList.remove('reading'));
}
