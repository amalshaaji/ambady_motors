// Verified regular Google listing hours. Exceptional holiday closures are not supplied.
const weekdayFormatter = new Intl.DateTimeFormat('en-US', {
 timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
export type WorkshopStatus = { isOpen: boolean; label: string };

export function getWorkshopStatus(date: Date = new Date()): WorkshopStatus {
 const parts = Object.fromEntries(weekdayFormatter.formatToParts(date).map(part => [part.type, part.value]));
 const minute = Number(parts.hour) * 60 + Number(parts.minute);
 const closing = parts.weekday === 'Sun' ? null : 19 * 60 + 30;
 const isOpen = closing !== null && minute >= 600 && minute < closing;
 let label: string;
 if (isOpen) label = 'Open now · Until 7:30 PM';
 else if (closing !== null && minute < 600) label = 'Closed · Opens 10 AM';
 else if (parts.weekday === 'Sat') label = 'Closed · Opens Monday 10 AM';
 else label = 'Closed · Opens tomorrow 10 AM';
 return { isOpen, label };
}
