import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { METRICS } from '../lib/data.ts';
import CountUp from './bits/CountUp.tsx';

export default function Metrics() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-metric]', {
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: THROTTLE,
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: 'top 82%', once: true }
        });
        gsap.from('.metric-rule', { scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: THROTTLE, stagger: 0.1, scrollTrigger: { trigger: root.current, start: 'top 82%', once: true } });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="mx-auto grid max-w-[var(--max)] gap-10 px-[var(--pad)] py-20 md:grid-cols-3 md:py-28" aria-label="Performance metrics">
      {METRICS.map(m => (
        <div key={m.label} data-metric>
          <div className="metric-rule mb-6 h-px bg-gradient-to-r from-racing to-steel" aria-hidden="true" />
          <p className="flex items-baseline gap-2 font-display text-[clamp(72px,9vw,140px)] leading-[0.85] text-titanium">
            <CountUp to={m.value} />
            {m.suffix && <span className="text-racing">{m.suffix}</span>}
            {m.unit && <span className="font-mono text-xl tracking-[0.2em] text-racing">{m.unit}</span>}
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">{m.label}</p>
        </div>
      ))}
    </section>
  );
}
