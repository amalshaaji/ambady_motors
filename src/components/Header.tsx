import { useEffect, useState } from 'react';
import { getWorkshopStatus, type WorkshopStatus } from '../lib/hours.ts';

const NAV: [string, string][] = [
  ['#bikes', 'Bikes'],
  ['#services', 'Services'],
  ['#diagnostics', 'Diagnostics'],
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

export default function Header() {
  const [open, setOpen] = useState(false);
  const status = useWorkshopStatus();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClick = (e: MouseEvent) => !(e.target as HTMLElement).closest('.site-header') && setOpen(false);
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 flex h-[72px] items-center gap-8 border-b border-steel bg-carbon/85 px-[var(--pad)] backdrop-blur-xl${open ? ' is-open' : ''}`}>
      <a href="#top" className="shrink-0" aria-label="Ambady Motors home">
        <img className="w-[150px] mix-blend-lighten lg:w-[180px]" src="/assets/ambady-logo.webp" alt="Ambady Motors — Two Wheeler Garage" width="1251" height="214" fetchPriority="high" />
      </a>
      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className="header-nav ml-auto"
        onClick={e => (e.target as HTMLElement).closest('a') && setOpen(false)}
      >
        {NAV.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <div className="hidden items-center gap-5 lg:flex">
        <span className="status font-mono text-[11px] uppercase tracking-wider text-zinc-400" role="status" aria-live="polite" data-open={status ? String(status.isOpen) : undefined} title="Regular hours in Asia/Kolkata. Public holiday hours may differ.">
          <i aria-hidden="true" />
          {status ? status.label : 'Mon–Sat · 10 AM–7:30 PM'}
        </span>
        <a href="#book" className="btn btn-sm">
          Book service <span aria-hidden="true">↗</span>
        </a>
      </div>
      <button className="menu-toggle ml-auto lg:hidden" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(v => !v)}>
        <span />
        <span />
      </button>
    </header>
  );
}
