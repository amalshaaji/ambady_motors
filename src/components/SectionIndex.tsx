import { useEffect, useState } from 'react';
import { ScrollTrigger } from '../lib/motion.ts';

// Sections shown in the numbered index, in page order. Each id must exist on the page.
const SECTIONS = [
  { id: 'bikes', label: 'Bikes' },
  { id: 'services', label: 'Services' },
  { id: 'diagnostics', label: 'Diagnostics' },
  { id: 'book', label: 'Book' },
  { id: 'workshop', label: 'Workshop' }
];

/**
 * Fixed numbered index on the right edge (desktop and tablet only).
 * The entry for the section crossing the middle of the viewport is highlighted.
 */
export default function SectionIndex() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const triggers = SECTIONS.map((s, i) => {
      const el = document.getElementById(s.id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: self => {
          if (self.isActive) setActive(i);
        }
      });
    });
    return () => triggers.forEach(t => t?.kill());
  }, []);

  return (
    <nav className="sec-index" aria-label="Page sections">
      <ol>
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className={i === active ? 'is-active' : undefined} aria-current={i === active ? 'true' : undefined}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <em>{s.label}</em>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
