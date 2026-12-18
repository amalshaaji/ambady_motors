import { useRef, useState } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../lib/motion.ts';
import { BAYS } from '../lib/data.ts';
import SplitReveal from './bits/SplitReveal.tsx';
import BikeSchematic from './BikeSchematic.tsx';

/**
 * "Bikes we service": on wide screens with motion allowed, the section pins and the four spec cards
 * slide across horizontally while a gear indicator shifts 1ST → 4TH. Otherwise it is a plain stack.
 */
export default function GarageBay() {
  const root = useRef<HTMLElement>(null);
  const [gear, setGear] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const section = root.current!;
        const track = section.querySelector<HTMLElement>('.bay-track')!;
        const fill = section.querySelector<HTMLElement>('.gear-fill')!;
        section.classList.add('is-pinned');
        const distance = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            onUpdate: self => {
              gsap.set(fill, { scaleX: self.progress });
              setGear(Math.min(BAYS.length - 1, Math.floor(self.progress * BAYS.length)));
            }
          }
        });
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(track, { clearProps: 'transform' });
          section.classList.remove('is-pinned');
          setGear(0);
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="bikes" className="garage-bay relative overflow-hidden border-y border-steel bg-gunmetal" aria-labelledby="bikes-title">
      <div className="bay-inner">
        <div className="bay-head px-[var(--pad)]">
          <p className="eyebrow">
            <span className="tick" aria-hidden="true" /> 01 / The garage bay
          </p>
          <h2 id="bikes-title" className="section-title">
            <SplitReveal text="Bikes we service." by="words" />
          </h2>
        </div>

        <div className="bay-track">
          {BAYS.map((bay, i) => (
            <article key={bay.gear} className="bay-card" aria-labelledby={`bay-${i}`}>
              <BikeSchematic className="bay-art" detail={false} />
              <span className="bay-num font-display" aria-hidden="true">
                0{i + 1}
              </span>
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-racing">
                  Gear {bay.gear} · Spec sheet
                </p>
                <h3 id={`bay-${i}`} className="mt-4 font-display text-[clamp(36px,4.4vw,72px)] uppercase leading-[0.9] text-titanium">
                  {bay.title}
                </h3>
                <p className="mt-5 max-w-[44ch] text-zinc-400">{bay.body}</p>
              </div>
              <ul className="relative mt-8 grid gap-px border border-steel bg-steel sm:grid-cols-2" aria-label={`${bay.title} we work on`}>
                {bay.models.map(model => (
                  <li key={model} className="flex items-center justify-between gap-3 bg-carbon px-4 py-3 text-sm text-zinc-200 sm:last:odd:col-span-2">
                    {model}
                    <span className="font-mono text-[10px] text-zinc-500" aria-hidden="true">
                      OK
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="gear-indicator px-[var(--pad)]" aria-hidden="true">
          <div className="flex justify-between font-mono text-xs tracking-[0.2em]">
            {BAYS.map((bay, i) => (
              <span key={bay.gear} className={i === gear ? 'text-racing' : i < gear ? 'text-zinc-300' : 'text-zinc-600'}>
                {bay.gear}
              </span>
            ))}
          </div>
          <div className="relative mt-3 h-[3px] bg-steel">
            <div className="gear-fill absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-racing to-redline" />
          </div>
        </div>
      </div>
      <p className="px-[var(--pad)] pb-8 text-xs text-zinc-500 md:hidden">Model compatibility and parts availability are confirmed when you book.</p>
    </section>
  );
}
