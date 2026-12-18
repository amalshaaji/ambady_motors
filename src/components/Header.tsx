import { useEffect, useState } from 'react';
import { getWorkshopStatus, type WorkshopStatus } from '../lib/hours.ts';

const NAV: [string, string][] = [
  ['#bikes', 'Bikes we service'],
  ['#services', 'Services'],
  ['#diagnostics', 'Inspection'],
  ['#book', 'Estimate'],
  ['#faq', 'FAQ'],
  ['#workshop', 'Find us']
];

function useWorkshopStatus() {
  const [status, setStatus] = useState<WorkshopStatus | null>(null);
  useEffect(() => {
    const update = () => setStatus(getWorkshopStatus());
    update();
    const timer = window.setInterval(update, 30000);
    const onVisible = () => !document.hidden && update();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);
  return status;
}

/** Floating centred nav block that drops open into a full menu. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const status = useWorkshopStatus();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClick = (e: MouseEvent) => !(e.target as HTMLElement).closest('.site-header') && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <div className="nav-bar">
        <a href="#top" className="shrink-0" aria-label="Ambady Motors home">
          <img className="w-[132px] mix-blend-lighten" src="/assets/ambady-logo.webp" alt="Ambady Motors — Two Wheeler Garage" width="1251" height="214" fetchPriority="high" />
        </a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(v => !v)}>
          <span />
          <span />
        </button>
      </div>
      <nav id="main-navigation" aria-label="Main navigation" className="nav-panel" onClick={e => (e.target as HTMLElement).closest('a') && setOpen(false)}>
        {NAV.map(([href, label], i) => (
          <a key={href} href={href}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {label}
          </a>
        ))}
        <p className="status" role="status" aria-live="polite" data-open={status ? String(status.isOpen) : undefined} title="Regular hours in Asia/Kolkata. Public holiday hours may differ.">
          <i aria-hidden="true" />
          {status ? status.label : 'Mon–Sat · 10 AM–7:30 PM'}
        </p>
      </nav>
    </header>
  );
}
