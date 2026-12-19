import { useRef, useState } from 'react';
import { gsap, useGSAP, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { HOTSPOTS } from '../lib/data.ts';
import BikeSchematic from './BikeSchematic.tsx';

/**
 * Inspection schematic. The bike traces itself as you scroll, each point pulses when chosen,
 * and its checklist slides in beside the drawing.
 */
export default function Diagnostics() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(HOTSPOTS[0].id);
  const spot = HOTSPOTS.find(h => h.id === active)!;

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
    <section ref={root} id="diagnostics" className="sec tone-light" aria-labelledby="diag-title">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="eyebrow">Inspection</p>
          <h2 id="diag-title" className="section-title">
            What we check, <em>point by point.</em>
          </h2>
          <p className="lede">Tap a point on the schematic to see what the workshop inspects there. Anything that needs work is explained, with an estimate, before we start.</p>
        </div>

        <div className="diag">
          <div className="diag-stage diag-stage--ref" data-reveal>
            <div className="diag-grid" aria-hidden="true" />
            <div className="diag-canvas">
              <BikeSchematic className="diag-svg" drawClass="diag-draw" />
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
            <p className="diag-caption" aria-hidden="true">
              <span>Ambady Motors · Inspection schematic</span>
              <span>25+ points</span>
            </p>
          </div>

          <div id="diag-panel" className="diag-panel" aria-live="polite">
            <p className="eyebrow">Point · {spot.label}</p>
            <h3 className="diag-title">{spot.label} checklist</h3>
            <ul className="diag-list">
              {spot.items.map((item, i) => (
                <li key={item} className="diag-item">
                  <span className="label">{String(i + 1).padStart(2, '0')}</span>
                  {item}
                  <span className="diag-dot" aria-hidden="true" />
                </li>
              ))}
            </ul>
            <div className="chips" role="group" aria-label="Choose an inspection point">
              {HOTSPOTS.map(h => (
                <button key={h.id} type="button" className={`chip${h.id === active ? ' is-on' : ''}`} aria-pressed={h.id === active} onClick={() => setActive(h.id)}>
                  {h.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
