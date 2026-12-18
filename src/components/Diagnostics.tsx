import { useRef, useState } from 'react';
import { gsap, useGSAP, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { HOTSPOTS } from '../lib/data.ts';
import BikeSchematic from './BikeSchematic.tsx';
import SplitReveal from './bits/SplitReveal.tsx';

/**
 * Interactive inspection schematic. Lines are traced with strokeDashoffset as you scroll;
 * each hotspot pulses an racing radar ring and slides open its diagnostic checklist.
 */
export default function Diagnostics() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(HOTSPOTS[0].id);
  const spot = HOTSPOTS.find(h => h.id === active)!;

  // Trace the schematic on scroll.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const paths = gsap.utils.toArray<SVGGeometryElement>('.diag-draw', root.current);
        paths.forEach(p => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        gsap.to(paths, {
          strokeDashoffset: 0,
          ease: 'none',
          stagger: 0.02,
          scrollTrigger: { trigger: root.current!.querySelector('.diag-stage'), start: 'top 85%', end: 'center 45%', scrub: true }
        });
        gsap.from('.hotspot', {
          scale: 0,
          opacity: 0,
          duration: 0.6,
          ease: 'back.out(2)',
          stagger: 0.08,
          scrollTrigger: { trigger: root.current!.querySelector('.diag-stage'), start: 'center 70%', once: true }
        });
        return () => gsap.set(paths, { clearProps: 'strokeDasharray,strokeDashoffset' });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  // Radar ring on the active node + panel slide.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const ring = root.current!.querySelector(`[data-ring="${active}"]`);
        if (ring) gsap.fromTo(ring, { scale: 1, opacity: 1 }, { scale: 1.8, opacity: 0, duration: 1.3, ease: 'power2.out', repeat: -1 });
        gsap.fromTo('.diag-panel', { clipPath: 'inset(0% 0% 0% 100%)', x: 24 }, { clipPath: 'inset(0% 0% 0% 0%)', x: 0, duration: 0.8, ease: THROTTLE });
        gsap.fromTo('.diag-item', { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.6, ease: THROTTLE, stagger: 0.06, delay: 0.15 });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [active], revertOnUpdate: true }
  );

  return (
    <section ref={root} id="diagnostics" className="section" aria-labelledby="diag-title">
      <div className="mb-12 max-w-3xl">
        <p className="eyebrow">
          <span className="tick" aria-hidden="true" /> 03 / Inspection telemetry
        </p>
        <h2 id="diag-title" className="section-title">
          <SplitReveal text="What we check," by="words" className="block" />
          <SplitReveal text="point by point." by="words" className="block text-racing" delay={0.1} />
        </h2>
        <p className="mt-6 max-w-[52ch] text-zinc-400">Tap a point on the schematic to see what the workshop inspects there. Anything that needs work is explained, with an estimate, before we start.</p>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div data-wipe className="diag-stage relative rounded-sm border border-steel bg-gunmetal p-4 sm:p-8">
          <div className="diag-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <BikeSchematic className="w-full stroke-zinc-400 [stroke-width:1.4]" drawClass="diag-draw" />
            {HOTSPOTS.map(h => (
              <button
                key={h.id}
                type="button"
                data-id={h.id}
                className={`hotspot${h.id === active ? ' is-active' : ''}`}
                style={{ left: `${(h.x / 800) * 100}%`, top: `${(h.y / 480) * 100}%` }}
                aria-pressed={h.id === active}
                aria-controls="diag-panel"
                onClick={() => setActive(h.id)}
              >
                <span className="hotspot-ring" data-ring={h.id} aria-hidden="true" />
                <span className="hotspot-dot" aria-hidden="true" />
                <span className="hotspot-label">{h.label}</span>
              </button>
            ))}
          </div>
          <p className="relative mt-4 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500" aria-hidden="true">
            <span>Ambady Motors · Inspection schematic</span>
            <span>Rev. 25+</span>
          </p>
        </div>

        <div id="diag-panel" className="diag-panel border border-steel bg-carbon p-7" aria-live="polite">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-racing">Node · {spot.label}</p>
          <h3 className="mt-3 font-display text-4xl uppercase text-titanium">{spot.label} checklist</h3>
          <ul className="mt-6 grid gap-2">
            {spot.items.map((item, i) => (
              <li key={item} className="diag-item flex items-center gap-4 border-t border-steel pt-3 text-zinc-300">
                <span className="font-mono text-xs text-zinc-500">{String(i + 1).padStart(2, '0')}</span>
                {item}
                <span className="ml-auto size-2 rounded-full bg-racing shadow-[0_0_12px_#FF1F1F]" aria-hidden="true" />
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Choose an inspection point">
            {HOTSPOTS.map(h => (
              <button key={h.id} type="button" className={`chip${h.id === active ? ' is-on' : ''}`} aria-pressed={h.id === active} onClick={() => setActive(h.id)}>
                {h.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
