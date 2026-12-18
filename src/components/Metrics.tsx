import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { METRICS } from '../lib/data.ts';
import CountUp from './bits/CountUp.tsx';
import Geometry from './Geometry.tsx';

const BRANDS = ['Honda', 'Hero', 'Bajaj', 'TVS', 'Yamaha', 'Suzuki', 'KTM', 'Ola'];

/** Dark "by the numbers" chapter with a tiled brand wall. */
export default function Metrics() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const st = { trigger: root.current, start: 'top 75%', once: true };
        gsap.from('[data-metric]', { y: 40, opacity: 0, duration: 1.1, ease: THROTTLE, stagger: 0.1, scrollTrigger: st });
        gsap.from('.brand-tile', { y: 24, opacity: 0, duration: 0.9, ease: THROTTLE, stagger: { each: 0.05, from: 'center' }, scrollTrigger: { trigger: '.brand-wall', start: 'top 90%', once: true } });
        gsap.to('.geo-unit', { rotation: -60, svgOrigin: '720 450', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="numbers tone-dark" aria-labelledby="numbers-title">
      <Geometry className="opacity-60" />
      <div className="relative mx-auto max-w-[var(--max)] px-[var(--pad)] py-[clamp(88px,11vw,170px)]">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <h2 id="numbers-title" className="section-title">
            Every brand
            <br />
            on the road.
          </h2>
          <p className="mono-cap max-w-[30ch] text-right">
            Scooters to sports bikes. If it runs on two wheels in Alappuzha, it comes through our gate.
          </p>
        </div>
        <div className="grid gap-px border border-steel bg-steel md:grid-cols-3">
          {METRICS.map(m => (
            <div key={m.label} data-metric className="bg-carbon p-8">
              <p className="mono-cap">{m.label}</p>
              <p className="mt-10 flex items-baseline gap-2 font-display text-[clamp(64px,8vw,128px)] font-medium leading-[0.85] tracking-tight text-titanium">
                <CountUp to={m.value} />
                {m.suffix && <span className="text-racing">{m.suffix}</span>}
                {m.unit && <span className="font-mono text-lg tracking-[0.2em] text-racing">{m.unit}</span>}
              </p>
            </div>
          ))}
        </div>
        <ul className="brand-wall mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8" aria-label="Brands we service">
          {BRANDS.map(b => (
            <li key={b} className="brand-tile">
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
