import { useRef, useState } from 'react';
import { gsap, useGSAP, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { SERVICES } from '../lib/data.ts';
import DecryptedText from './bits/DecryptedText.tsx';

const PICK = ['General service', 'OBD / ECU diagnostics', 'Engine & clutch', 'Brakes & suspension', 'Electrical', 'Tyres & wheels'];

// Three full-bleed chapters, two services each.
const CHAPTERS = [
  { kicker: 'Routine care', title: 'Maintain', line: 'The service that keeps a daily ride feeling new.', items: [0, 5], img: '/assets/photos/svc-maintain.webp', mobile: '/assets/photos/svc-maintain-mobile.webp', w: 1920, h: 1280, pos: '50% 55%' },
  { kicker: 'Fault finding', title: 'Diagnose', line: 'We read the bike before we reach for a spanner.', items: [1, 4], img: '/assets/photos/svc-diagnose.webp', mobile: '/assets/photos/svc-diagnose-mobile.webp', w: 1920, h: 1280, pos: '50% 45%' },
  { kicker: 'Mechanical work', title: 'Restore', line: 'Engines, clutches, brakes and forks put right.', items: [2, 3], img: '/assets/photos/svc-restore.webp', mobile: '/assets/photos/svc-restore-mobile.webp', w: 1920, h: 1280, pos: '50% 50%' }
];

function ServiceLink({ index, onPick }: { index: number; onPick: (v: string) => void }) {
  const [hot, setHot] = useState(false);
  const s = SERVICES[index];
  return (
    <a href="#book" className="chapter-item" onClick={() => onPick(PICK[index])} onPointerEnter={() => setHot(true)} onPointerLeave={() => setHot(false)} onFocus={() => setHot(true)} onBlur={() => setHot(false)}>
      <DecryptedText text={s.code} active={hot} className="mono-cap text-racing" />
      <strong>{s.title}</strong>
      <span>{s.body}</span>
      <em>
        Add to estimate <b aria-hidden="true">↗</b>
      </em>
    </a>
  );
}

function Chapter({ c, index, onPick }: { c: (typeof CHAPTERS)[number]; index: number; onPick: (v: string) => void }) {
  return (
    <article className="chapter tone-dark" aria-labelledby={`chapter-${index}`}>
      <div className="chapter-photo" aria-hidden="true">
        <picture>
          <source media="(max-width: 699px)" srcSet={c.mobile} />
          <img className="photo" src={c.img} alt="" width={c.w} height={c.h} loading="lazy" style={{ objectPosition: c.pos }} />
        </picture>
      </div>
      <div className="chapter-card">
        <div className="chapter-head">
          <p className="mono-cap">0{index + 1}</p>
          <p className="chapter-line">{c.line}</p>
          <p className="mono-cap chapter-kicker">{c.kicker}</p>
          <h3 id={`chapter-${index}`} className="chapter-title">
            {c.title}
          </h3>
        </div>
        <div className="chapter-items">
          {c.items.map(i => (
            <ServiceLink key={i} index={i} onPick={onPick} />
          ))}
        </div>
      </div>
    </article>
  );
}

/** Stacked full-bleed chapters: each one slides over the last while its photo pushes in. */
export default function Services({ onPick }: { onPick: (v: string) => void }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const chapters = gsap.utils.toArray<HTMLElement>('.chapter', root.current);
        chapters.forEach((ch, i) => {
          const photo = ch.querySelector('.photo');
          const card = ch.querySelector('.chapter-card');
          gsap.fromTo(photo, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: ch, start: 'top bottom', end: 'top top', scrub: true } });
          gsap.from(card, { yPercent: 40, opacity: 0, duration: 1.2, ease: THROTTLE, scrollTrigger: { trigger: ch, start: 'top 55%', once: true } });
          gsap.from(ch.querySelectorAll('.chapter-item'), { y: 30, opacity: 0, duration: 1, ease: THROTTLE, stagger: 0.1, delay: 0.25, scrollTrigger: { trigger: ch, start: 'top 55%', once: true } });
          // The chapter underneath dims and sinks as the next one covers it.
          if (i < chapters.length - 1) {
            gsap.to(ch.querySelector('.chapter-photo'), { opacity: 0.35, scale: 0.94, ease: 'none', scrollTrigger: { trigger: chapters[i + 1], start: 'top bottom', end: 'top top', scrub: true } });
          }
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="services" aria-labelledby="services-title">
      <h2 id="services-title" className="sr-only">
        Our services
      </h2>
      {CHAPTERS.map((c, i) => (
        <Chapter key={c.title} c={c} index={i} onPick={onPick} />
      ))}
      <p className="services-note tone-dark">Turnaround depends on inspection, workload and parts availability.</p>
    </section>
  );
}
