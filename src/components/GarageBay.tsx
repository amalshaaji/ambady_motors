import { useRef, useState } from 'react';
import { gsap, useGSAP, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { BAYS } from '../lib/data.ts';
import SplitReveal from './bits/SplitReveal.tsx';
import BikeSchematic from './BikeSchematic.tsx';

const LEDS = 16;

/**
 * "Bikes we service" as a gearbox. On wide screens with motion allowed the section pins and scrolling
 * shifts through four gears: the gear digit rolls like an odometer, the category panels swap through a
 * masked wipe, the blueprint bike turns, and a row of shift lights fills toward the redline.
 * On phones, with reduced motion or without JavaScript, the four categories are a plain stack.
 */
export default function GarageBay() {
  const root = useRef<HTMLElement>(null);
  const [gear, setGear] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const section = root.current!;
        section.classList.add('is-pinned');
        const q = gsap.utils.selector(section);
        const panels = q('.gb-panel');
        const leds = q('.gb-led');
        const steps = BAYS.length - 1;

        gsap.set(panels.slice(1), { autoAlpha: 0, yPercent: 18, clipPath: 'inset(100% 0% 0% 0%)' });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${window.innerHeight * 3.2}`,
            invalidateOnRefresh: true,
            onUpdate: self => {
              const lit = Math.round(self.progress * LEDS);
              leds.forEach((led, i) => led.classList.toggle('is-lit', i < lit));
              setGear(Math.min(steps, Math.round(self.progress * steps)));
            }
          }
        });

        for (let i = 1; i <= steps; i++) {
          const at = i - 1 + 0.25;
          const prev = panels[i - 1];
          const next = panels[i];
          tl.to(prev, { autoAlpha: 0, yPercent: -18, clipPath: 'inset(0% 0% 100% 0%)', duration: 0.5, ease: 'power2.in' }, at)
            .to(next, { autoAlpha: 1, yPercent: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: THROTTLE }, at + 0.35)
            .from(next.querySelectorAll('.gb-chip'), { x: 40, autoAlpha: 0, duration: 0.4, stagger: 0.06, ease: THROTTLE }, at + 0.55)
            .to(q('.gb-digits'), { yPercent: (-100 * i) / BAYS.length, duration: 0.6, ease: 'back.inOut(1.6)' }, at + 0.2);
        }
        tl.to(q('.gb-bike'), { rotation: -6, xPercent: -12, scale: 1.12, duration: steps + 0.25 }, 0)
          .fromTo(q('.gb-needle'), { rotation: 0 }, { rotation: 110, duration: steps + 0.25, svgOrigin: '60 60' }, 0)
          .to({}, { duration: 0.4 });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set([...panels, ...q('.gb-chip'), ...q('.gb-digits'), ...q('.gb-bike')], { clearProps: 'all' });
          leds.forEach(led => led.classList.remove('is-lit'));
          section.classList.remove('is-pinned');
          setGear(0);
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="bikes" className="gearbox relative overflow-hidden border-y border-steel bg-gunmetal" aria-labelledby="bikes-title">
      <div className="gb-inner">
        <div className="gb-head">
          <p className="eyebrow">
            <span className="tick" aria-hidden="true" /> 01 / The gearbox
          </p>
          <h2 id="bikes-title" className="section-title">
            <SplitReveal text="Bikes we service." by="words" />
          </h2>
        </div>

        <div className="gb-stage">
          <BikeSchematic className="gb-bike" detail={false} />

          <div className="gb-gear" aria-hidden="true">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-500">Gear</span>
            <div className="gb-window">
              <div className="gb-digits">
                {BAYS.map((_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
            </div>
            <svg className="gb-dial" viewBox="0 0 120 120">
              <path d="M20 95 A50 50 0 1 1 100 95" fill="none" stroke="#27272A" strokeWidth="4" strokeLinecap="round" />
              <path d="M88 38 A50 50 0 0 1 100 95" fill="none" stroke="#FF1F1F" strokeWidth="4" strokeLinecap="round" />
              <line className="gb-needle" x1="60" y1="60" x2="28" y2="88" stroke="#FAFAFA" strokeWidth="2" strokeLinecap="round" />
              <circle cx="60" cy="60" r="4" fill="#FAFAFA" />
            </svg>
          </div>

          <div className="gb-panels">
            {BAYS.map((bay, i) => (
              <article key={bay.gear} className="gb-panel" aria-labelledby={`bay-${i}`}>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-racing">
                  {String(i + 1).padStart(2, '0')} / {bay.gear} gear
                </p>
                <h3 id={`bay-${i}`} className="gb-title">
                  {bay.title}
                </h3>
                <p className="mt-5 max-w-[46ch] text-lg text-zinc-400">{bay.body}</p>
                <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${bay.title} we work on`}>
                  {bay.models.map(model => (
                    <li key={model} className="gb-chip">
                      <i aria-hidden="true" />
                      {model}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="gb-lights" aria-hidden="true">
          <div className="flex gap-1.5">
            {Array.from({ length: LEDS }, (_, i) => (
              <span key={i} className={`gb-led${i >= LEDS - 4 ? ' is-red' : ''}`} />
            ))}
          </div>
          <div className="mt-3 flex justify-between font-mono text-[11px] tracking-[0.24em]">
            {BAYS.map((bay, i) => (
              <span key={bay.gear} className={i === gear ? 'text-racing' : i < gear ? 'text-zinc-300' : 'text-zinc-600'}>
                {bay.gear}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="gb-note">Model compatibility and parts availability are confirmed when you book.</p>
    </section>
  );
}
