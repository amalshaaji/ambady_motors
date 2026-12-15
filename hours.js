// Verified regular Google listing hours. Exceptional holiday closures are not supplied.
const weekdayFormatter = new Intl.DateTimeFormat('en-US', {
 timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
export function getWorkshopStatus(date = new Date()) {
 const parts = Object.fromEntries(weekdayFormatter.formatToParts(date).map(part => [part.type, part.value]));
 const minute = Number(parts.hour) * 60 + Number(parts.minute);
 const closing = parts.weekday === 'Sun' ? null : parts.weekday === 'Sat' ? 17 * 60 : 19 * 60 + 30;
 const isOpen = closing !== null && minute >= 600 && minute < closing;
 let label;
 if (isOpen) label = `Open now · Until ${parts.weekday === 'Sat' ? '5 PM' : '7:30 PM'}`;
 else if (closing !== null && minute < 600) label = 'Closed · Opens 10 AM';
 else if (parts.weekday === 'Sat') label = 'Closed · Opens Monday 10 AM';
 else label = 'Closed · Opens tomorrow 10 AM';
 return { isOpen, label };
}
export function updateWorkshopStatus() {
 const badge = document.querySelector('#workshop-status');
 if (!badge) return;
 const status = getWorkshopStatus();
 badge.querySelector('span').textContent = status.label;
 badge.dataset.open = String(status.isOpen);
 badge.title = 'Regular hours in Asia/Kolkata. Public holiday hours may differ.';
}
