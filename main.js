// Apply the device preference or the visitor's saved choice before first paint.
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeColor = document.querySelector('meta[name="theme-color"]');
let preference;
try {
  preference = localStorage.getItem('theme');
} catch {
  // The switch still works when the browser blocks storage.
}
function applyTheme() {
  const dark = preference ? preference === 'dark' : systemTheme.matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeColor.content = dark ? '#181a1e' : '#ffffff';
  const button = document.querySelector('.theme-switch');
  if (button) {
    const action = dark ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', action);
    button.title = action;
  }
}
applyTheme();
systemTheme.addEventListener('change', applyTheme);

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.theme-switch');
  applyTheme();
  button.hidden = false;
  button.addEventListener('click', () => {
    preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    try {
      localStorage.setItem('theme', preference);
    } catch {
      // Keep the choice for this visit only.
    }
  });

  // Singapore time, regardless of the visitor’s time zone.
  const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  function updateClock() {
    document.getElementById('clock').textContent = localTime.format(new Date()) + ' SGT';
  }
  updateClock();
  setInterval(updateClock, 15000);
});
