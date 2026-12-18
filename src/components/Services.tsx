import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { SERVICES, type Service } from '../lib/data.ts';
import SpotlightCard from './bits/SpotlightCard.tsx';
import DecryptedText from './bits/DecryptedText.tsx';
import SplitReveal from './bits/SplitReveal.tsx';

// Bento placement on a 4-column grid (desktop).
const SPANS = ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2', '', '', 'lg:col-span-2', 'lg:col-span-2'];
const PICK = ['General service', 'OBD / ECU diagnostics', 'Engine & clutch', 'Brakes & suspension', 'Electrical', 'Tyres & wheels'];

function ServiceCard({ service, index, onPick }: { service: Service; index: number; onPick: (v: string) => void }) {
  const [hot, setHot] = useState(false);
  const big = index === 0;
  return (
    <SpotlightCard className={`bento ${SPANS[index]}`} data-bento onPointerEnter={() => setHot(true)} onPointerLeave={() => setHot(false)}>
      <a href="#book" className="flex h-full flex-col p-7" onClick={() => onPick(PICK[index])} onFocus={() => setHot(true)} onBlur={() => setHot(false)}>
        <div className="flex items-start justify-between gap-4">
          <DecryptedText text={service.code} active={hot} className="font-mono text-xs tracking-[0.16em] text-racing" />
          <svg className={`shrink-0 text-zinc-500 transition-colors duration-300 ${hot ? 'text-racing' : ''} ${big ? 'size-14' : 'size-9'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <path d={service.icon} />
          </svg>
        </div>
        <h3 className={`mt-auto pt-10 font-display uppercase leading-[0.92] text-titanium ${big ? 'text-[clamp(40px,4vw,64px)]' : 'text-3xl'}`}>{service.title}</h3>
        <p className={`mt-3 text-zinc-400 ${big ? 'max-w-[40ch] text-base' : 'text-sm'}`}>{service.body}</p>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-steel pt-4">
          <span className="text-xs text-zinc-500">{service.tag}</span>
          <span className="bento-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </a>
    </SpotlightCard>
  );
}

export default function Services({ onPick }: { onPick: (v: string) => void }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-bento]', root.current);
        gsap.set(cards, { opacity: 0, y: 30, scale: 0.94 });
        const triggers = ScrollTrigger.batch(cards, {
          start: 'top 88%',
          once: true,
          onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 1, ease: THROTTLE, stagger: 0.08, overwrite: true })
        });
        return () => triggers.forEach(t => t.kill());
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="services" className="section" aria-labelledby="services-title">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="eyebrow">
            <span className="tick" aria-hidden="true" /> 02 / Service bay
          </p>
          <h2 id="services-title" className="section-title">
            <SplitReveal text="Built around" by="words" className="block" />
            <SplitReveal text="your ride." by="words" className="block text-racing" delay={0.1} />
          </h2>
        </div>
        <p className="max-w-[40ch] text-zinc-400" data-parallax="30">The right tools, the right attention, and a clear estimate before any work begins.</p>
      </div>
      <div className="grid auto-rows-[minmax(240px,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <ServiceCard key={s.code} service={s} index={i} onPick={onPick} />
        ))}
      </div>
      <p className="mt-6 text-xs text-zinc-500">Turnaround depends on inspection, workload and parts availability.</p>
    </section>
  );
}
