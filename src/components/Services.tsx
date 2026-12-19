import { useState } from 'react';
import { SERVICES } from '../lib/data.ts';
import DecryptedText from './bits/DecryptedText.tsx';

// Estimator checklist items that each service feeds into.
const PICK = ['General service', 'OBD / ECU diagnostics', 'Engine & clutch', 'Brakes & suspension', 'Electrical', 'Tyres & wheels'];

// Three pillars, two services each.
const PILLARS = [
  { kicker: 'Routine care', title: 'Maintain', line: 'The service that keeps a daily ride feeling new.', items: [0, 5], img: '/assets/photos/svc-maintain.webp', mobile: '/assets/photos/svc-maintain-mobile.webp', w: 1920, h: 1280, pos: '50% 55%' },
  { kicker: 'Fault finding', title: 'Diagnose', line: 'We read the bike before we reach for a spanner.', items: [1, 4], img: '/assets/photos/svc-diagnose.webp', mobile: '/assets/photos/svc-diagnose-mobile.webp', w: 1920, h: 1092, pos: '50% 45%' },
  { kicker: 'Mechanical work', title: 'Restore', line: 'Engines, clutches, brakes and forks put right.', items: [2, 3], img: '/assets/photos/svc-restore.webp', mobile: '/assets/photos/svc-restore-mobile.webp', w: 1920, h: 1280, pos: '50% 50%' }
];

function ServiceLink({ index, onPick }: { index: number; onPick: (v: string) => void }) {
  const [hot, setHot] = useState(false);
  const s = SERVICES[index];
  return (
    <a
      href="#book"
      className="svc"
      onClick={() => onPick(PICK[index])}
      onPointerEnter={() => setHot(true)}
      onPointerLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
    >
      <DecryptedText text={s.code} active={hot} className="svc__code" />
      <strong className="svc__title">{s.title}</strong>
      <span className="svc__body">{s.body}</span>
      <em className="svc__add">
        Add to estimate <span aria-hidden="true">↗</span>
      </em>
    </a>
  );
}

export default function Services({ onPick }: { onPick: (v: string) => void }) {
  return (
    <section id="services" className="sec tone-dark" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="eyebrow">Services</p>
          <h2 id="services-title" className="section-title">
            Routine care, <em>fault finding</em> and mechanical work.
          </h2>
        </div>
        <div className="pillars" data-stagger>
          {PILLARS.map((p, i) => (
            <article key={p.title} className="pillar" aria-labelledby={`pillar-${i}`}>
              <div className="pillar__media" data-parallax>
                <picture>
                  <source media="(max-width: 699px)" srcSet={p.mobile} />
                  <img src={p.img} alt="" width={p.w} height={p.h} loading="lazy" style={{ objectPosition: p.pos }} />
                </picture>
              </div>
              <div className="pillar__body">
                <p className="label">
                  0{i + 1} · {p.kicker}
                </p>
                <h3 id={`pillar-${i}`} className="pillar__title">
                  {p.title}
                </h3>
                <p className="pillar__line">{p.line}</p>
                <ul className="pillar__list">
                  {p.items.map(item => (
                    <li key={item}>
                      <ServiceLink index={item} onPick={onPick} />
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="note">Turnaround depends on inspection, workload and parts availability.</p>
      </div>
    </section>
  );
}
