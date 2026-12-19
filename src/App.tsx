import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, THROTTLE, openIntro } from './lib/motion.ts';
import Header from './components/Header.tsx';
import SectionIndex from './components/SectionIndex.tsx';
import Hero from './components/Hero.tsx';
import BikesGrid from './components/BikesGrid.tsx';
import Services from './components/Services.tsx';
import Diagnostics from './components/Diagnostics.tsx';
import Metrics from './components/Metrics.tsx';
import Estimator from './components/Estimator.tsx';
import { Faq, Footer, Reviews, Workshop } from './components/Info.tsx';

/** Smooth scrolling with Lenis, driven by the GSAP ticker so ScrollTrigger stays in step. */
function useSmoothScroll() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const lenis = new Lenis({ autoRaf: false, anchors: { offset: -88 }, lerp: 0.11 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    return () => mm.revert();
  });
}

/**
 * Scroll-led motion for the whole page: reveals, staggered groups and photo parallax.
 * Distances and timings are shared so every section moves with the same rhythm.
 * Phones get a shorter travel distance so reveals feel calm on small screens.
 */
const REVEAL = { duration: 0.9, start: 'top 85%', clearProps: 'transform' } as const;

function usePageMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const wide = window.matchMedia('(min-width: 768px)').matches;
      const rise = wide ? 32 : 18;
      const drop = wide ? 24 : 14;

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el => {
        gsap.from(el, {
          y: rise,
          opacity: 0,
          ease: THROTTLE,
          ...REVEAL,
          scrollTrigger: { trigger: el, start: REVEAL.start, once: true }
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach(group => {
        gsap.from(Array.from(group.children), {
          y: drop,
          opacity: 0,
          duration: 0.9,
          ease: THROTTLE,
          stagger: 0.07,
          clearProps: 'transform',
          scrollTrigger: { trigger: group, start: 'top 85%', once: true }
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el => {
        const img = el.querySelector('img');
        if (img) gsap.fromTo(img, { yPercent: -6, scale: 1.1 }, { yPercent: 6, scale: 1.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    return () => mm.revert();
  });
}

export default function App() {
  const modelRef = useRef<HTMLInputElement>(null);
  const [checked, setChecked] = useState<string[]>(['General service']);

  useEffect(() => {
    (window as unknown as { __ambadyReady: boolean }).__ambadyReady = true;
    document.querySelectorAll('[data-year]').forEach(el => (el.textContent = String(new Date().getFullYear())));
    openIntro();
  }, []);
  useSmoothScroll();
  usePageMotion();

  // Service links stay plain #book anchors; with JavaScript they also tick the matching service.
  const pick = (item: string) => {
    setChecked(list => (list.includes(item) ? list : [...list, item]));
    window.setTimeout(() => modelRef.current?.focus({ preventScroll: true }), 900);
  };
  const toggle = (item: string) => setChecked(list => (list.includes(item) ? list.filter(i => i !== item) : [...list, item]));

  return (
    <div className="site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <SectionIndex />
      <main id="main">
        <Hero />
        <BikesGrid />
        <Services onPick={pick} />
        <Diagnostics />
        <Metrics />
        <Estimator checked={checked} onToggle={toggle} modelRef={modelRef} />
        <Faq />
        <Workshop />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
