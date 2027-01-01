// Singapore time, regardless of the visitor’s time zone.
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
function updateClock() {
  document.getElementById('clock').textContent = localTime.format(new Date()) + ' SGT';
}
updateClock();
setInterval(updateClock, 15000);
