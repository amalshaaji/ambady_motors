import { useEffect, useState } from 'react';
import Magnet from './reactbits/Magnet.jsx';
import { getWorkshopStatus } from '../lib/hours.js';

const NAV = [
  ['#about', 'About'],
  ['#services', 'Services'],
  ['#brands', 'Brands'],
  ['#faq', 'FAQ'],
  ['#workshop', 'Find us']
];

function useWorkshopStatus() {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    const update = () => setStatus(getWorkshopStatus());
    update();
    const timer = setInterval(update, 30000);
    const onVisible = () => !document.hidden && update();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(timer);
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
    const onKey = e => e.key === 'Escape' && setOpen(false);
    const onClick = e => !e.target.closest('.site-header') && setOpen(false);
    const wide = window.matchMedia('(min-width: 1001px)');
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
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <a href="#top" className="logo" aria-label="Ambady Motors home">
        <img src="/assets/ambady-logo.webp" alt="Ambady Motors — Two Wheeler Garage" width="1251" height="214" fetchPriority="high" />
      </a>
      <nav className="header-nav" id="main-navigation" aria-label="Main navigation" onClick={e => e.target.closest('a') && setOpen(false)}>
        {NAV.map(([href, label]) => (
          <a key={href} href={href}>
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <span className="status" role="status" aria-live="polite" data-open={status ? String(status.isOpen) : undefined} title="Regular hours in Asia/Kolkata. Public holiday hours may differ.">
          <i aria-hidden="true" />
          <span>{status ? status.label : 'Mon–Sat · 10 AM–7:30 PM'}</span>
        </span>
        <Magnet padding={40} magnetStrength={4} wrapperClassName="header-cta">
          <a href="#booking" className="button button-sm">
            Book service <span aria-hidden="true">↗</span>
          </a>
        </Magnet>
      </div>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="main-navigation"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen(v => !v)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
