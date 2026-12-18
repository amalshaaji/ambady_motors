import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../lib/motion.ts';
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

/** Floating header bar built around the logo: status, a Book button and a drop-down menu. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const status = useWorkshopStatus();
  const root = useRef<HTMLElement>(null);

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

  // Page progress runs along the bar's bottom edge; the bar tucks in once you start scrolling.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.nav-bar', { yPercent: -140, opacity: 0, duration: 1.1, delay: 0.2, ease: 'power3.out' });
        gsap.to('.nav-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
      });
      const onScroll = () => root.current?.classList.toggle('is-compact', window.scrollY > 80);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <header ref={root} className={`site-header${open ? ' is-open' : ''}`}>
      <div className="nav-bar">
        <a href="#top" className="nav-logo" aria-label="Ambady Motors home">
          <img src="/assets/ambady-logo.webp" alt="Ambady Motors — Two Wheeler Garage" width="1251" height="214" fetchPriority="high" />
        </a>
        <p className="status nav-status" role="status" aria-live="polite" data-open={status ? String(status.isOpen) : undefined} title="Regular hours in Asia/Kolkata. Public holiday hours may differ.">
          <i aria-hidden="true" />
          {status ? status.label : 'Mon–Sat · 10 AM–7:30 PM'}
        </p>
        <a href="#book" className="nav-book">
          Book <span aria-hidden="true">↗</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(v => !v)}>
          <span />
          <span />
        </button>
        <span className="nav-progress" aria-hidden="true" />
      </div>
      <nav id="main-navigation" aria-label="Main navigation" className="nav-panel" onClick={e => (e.target as HTMLElement).closest('a') && setOpen(false)}>
        {NAV.map(([href, label], i) => (
          <a key={href} href={href}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {label}
          </a>
        ))}
        <p className="nav-panel-foot">Thiruvambady, Alappuzha · Mon–Sat 10 AM–7:30 PM</p>
      </nav>
    </header>
  );
}
