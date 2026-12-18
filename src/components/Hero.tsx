import { useRef } from 'react';
import { gsap, useGSAP, introReady, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import SplitReveal from './bits/SplitReveal.tsx';
import Magnet from './bits/Magnet.tsx';
import BikeSchematic from './BikeSchematic.tsx';

type Props = { onPick: (service: string) => void };

const QUICK: [string, string, string][] = [
  ['01 / Maintain', 'Periodic service', 'General service'],
  ['02 / Diagnose', 'OBD-II & ECU scan', 'OBD / ECU diagnostics'],
  ['03 / Restore', 'Brakes & suspension', 'Brakes & suspension']
];

export default function Hero({ onPick }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({ paused: true, defaults: { ease: THROTTLE } });
        tl.fromTo(q('[data-hero-fade]'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.07 }, 0.5)
          .fromTo(q('.hero-blueprint'), { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 1.8 }, 0)
          .fromTo(q('.hero-redline'), { scaleX: 0 }, { scaleX: 1, duration: 1.4, transformOrigin: 'left center' }, 0.3);
        introReady.then(() => tl.play());

        // Blueprint parallax: 3D tilt that follows the cursor at 60fps via quickTo.
        const bp = q('.hero-blueprint')[0] as HTMLElement;
        const grid = q('.hero-grid')[0] as HTMLElement;
        const rx = gsap.quickTo(bp, 'rotationX', { duration: 0.8, ease: 'power3.out' });
        const ry = gsap.quickTo(bp, 'rotationY', { duration: 0.8, ease: 'power3.out' });
        const bx = gsap.quickTo(bp, 'x', { duration: 0.8, ease: 'power3.out' });
        const gx = gsap.quickTo(grid, 'x', { duration: 1.2, ease: 'power3.out' });
        const gy = gsap.quickTo(grid, 'y', { duration: 1.2, ease: 'power3.out' });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          ry(nx * 14);
          rx(-ny * 10);
          bx(nx * 30);
          gx(nx * -18);
          gy(ny * -18);
        };
        const fine = window.matchMedia('(pointer: fine)').matches;
        if (fine) window.addEventListener('pointermove', onMove, { passive: true });

        // Scroll away: blueprint drifts, copy lifts.
        gsap.to(q('.hero-copy'), { yPercent: -14, autoAlpha: 0.15, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to(q('.hero-blueprint-wrap'), { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });

        return () => window.removeEventListener('pointermove', onMove);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="hero relative isolate flex min-h-svh flex-col justify-end overflow-hidden px-[var(--pad)] pb-10 pt-28" aria-labelledby="hero-title">
      <div className="hero-grid pointer-events-none absolute -inset-10 -z-20" aria-hidden="true" />
      <div className="hero-blueprint-wrap pointer-events-none absolute inset-x-0 top-[12%] -z-10 flex justify-end [perspective:1200px] md:top-[10%]" aria-hidden="true">
        <BikeSchematic className="hero-blueprint w-[115%] max-w-[1100px] translate-x-[18%] stroke-racing/30 [stroke-width:1.2] md:w-[78%] md:translate-x-[6%]" />
      </div>
      <div className="hero-glow pointer-events-none absolute -z-10" aria-hidden="true" />

      <div className="hero-copy mx-auto w-full max-w-[var(--max)]">
        <p className="eyebrow" data-hero-fade>
          <span className="tick" aria-hidden="true" /> Thiruvambady, Alappuzha · Multi-brand two-wheeler garage · 25+ years
        </p>
        <h1 id="hero-title" className="hero-title font-display uppercase text-titanium">
          <SplitReveal text="Precision care" trigger="intro" className="block" />
          <SplitReveal text="for every ride" trigger="intro" className="block text-racing" delay={0.12} />
          <SplitReveal text="in Alappuzha." trigger="intro" className="block" delay={0.24} />
        </h1>
        <div className="hero-redline my-8 h-px w-full max-w-[640px] bg-gradient-to-r from-redline via-racing to-transparent" aria-hidden="true" />
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="max-w-[46ch] text-lg text-zinc-300" data-hero-fade>
              Over 25 years of two-wheeler experience. Clear estimates, genuine spares and digital diagnostics for the bike you ride every day.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4" data-hero-fade>
              <Magnet radius={60}>
                <a href="#book" className="btn">
                  Book via WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </Magnet>
              <a href="#bikes" className="btn btn-ghost">
                See what we service <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <nav className="grid border-t border-steel sm:grid-cols-3" aria-label="Quick service booking">
            {QUICK.map(([label, title, value]) => (
              <a key={value} href="#book" className="hero-rail group" onClick={() => onPick(value)} data-hero-fade>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-racing">{label}</span>
                <strong className="font-display text-2xl uppercase leading-none text-titanium">{title}</strong>
                <span className="absolute right-4 top-5 text-zinc-500 transition group-hover:text-racing" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
