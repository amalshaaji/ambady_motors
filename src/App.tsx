import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, THROTTLE } from './lib/motion.ts';
import Preloader from './components/Preloader.tsx';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import GarageBay from './components/GarageBay.tsx';
import Services from './components/Services.tsx';
import Diagnostics from './components/Diagnostics.tsx';
import Metrics from './components/Metrics.tsx';
import Estimator from './components/Estimator.tsx';
import { Faq, Footer, Reviews, Workshop } from './components/Info.tsx';
import ScrollBand from './components/ScrollBand.tsx';
import { useScrollFx } from './lib/useScrollFx.ts';

/** Lenis smooth scrolling driven by the GSAP ticker so ScrollTrigger stays perfectly in sync. */
function useSmoothScroll() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const lenis = new Lenis({ autoRaf: false, anchors: { offset: -80 }, lerp: 0.11 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      const sync = () => (document.documentElement.classList.contains('is-loading') ? lenis.stop() : lenis.start());
      sync();
      const observer = new MutationObserver(sync);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      return () => {
        observer.disconnect();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    return () => mm.revert();
  });
}

export default function App() {
  const modelRef = useRef<HTMLInputElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [checked, setChecked] = useState<string[]>(['General service']);

  useEffect(() => {
    (window as unknown as { __ambadyReady: boolean }).__ambadyReady = true;
    document.querySelectorAll('[data-year]').forEach(el => (el.textContent = String(new Date().getFullYear())));
  }, []);
  useSmoothScroll();
  useScrollFx();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.to(progress.current, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
      gsap.from('.footer-word', { yPercent: 60, opacity: 0, duration: 1.4, ease: THROTTLE, scrollTrigger: { trigger: '.footer-word', start: 'top 95%', once: true } });
    });
    return () => mm.revert();
  });

  // Service links stay plain #book anchors; with JavaScript they also tick the matching service.
  const pick = (item: string) => {
    setChecked(list => (list.includes(item) ? list : [...list, item]));
    window.setTimeout(() => modelRef.current?.focus({ preventScroll: true }), 900);
  };
  const toggle = (item: string) => setChecked(list => (list.includes(item) ? list.filter(i => i !== item) : [...list, item]));

  return (
    <div className="site" id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Preloader />
      <div ref={progress} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left scale-x-0 bg-gradient-to-r from-racing to-redline" aria-hidden="true" />
      <Header />
      <main id="main">
        <Hero onPick={pick} />
        <GarageBay />
        <ScrollBand words={['Service', 'Diagnose', 'Repair', 'Ride']} />
        <Services onPick={pick} />
        <Diagnostics />
        <ScrollBand words={['Honda', 'Hero', 'Bajaj', 'TVS', 'Yamaha', 'Suzuki', 'KTM']} reverse />
        <Metrics />
        <Estimator checked={checked} onToggle={toggle} modelRef={modelRef} />
        <ScrollBand words={['Thiruvambady', 'Alappuzha', 'Kerala']} />
        <Faq />
        <Workshop />
      </main>
      <Reviews />
      <Footer />
    </div>
  );
}
