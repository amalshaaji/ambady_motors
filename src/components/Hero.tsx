import { useRef } from 'react';
import { gsap, useGSAP, introReady, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { PHONE } from '../lib/data.ts';
import Magnet from './bits/Magnet.tsx';

/** Full-height opening: the photo settles, the title rises line by line, then the copy fades in. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: THROTTLE } });
        tl.from('.hero__media img', { scale: 1.16, duration: 2.6 }, 0)
          .from('.hero__line > span', { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.3)
          .from('[data-hero]', { y: 22, opacity: 0, duration: 1, stagger: 0.08 }, 0.9);
        introReady.then(() => tl.play());

        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.hero__inner', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__media img', { yPercent: 12, ease: 'none', scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="top" className="hero tone-dark" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <picture>
          <source media="(max-width: 699px)" srcSet="/assets/photos/hero-mobile.webp" />
          <img src="/assets/photos/hero.webp" alt="" width="1920" height="1080" fetchPriority="high" />
        </picture>
      </div>

      <p className="hero__meta" data-hero>
        <span>Thiruvambady, Alappuzha</span>
        <span>Multi-brand two-wheeler garage · 25+ years</span>
      </p>

      <div className="hero__inner">
        <p className="label" data-hero>
          Precision care for every ride
        </p>
        <h1 id="hero-title" className="hero__title">
          <span className="hero__line">
            <span>Ambady</span>
          </span>
          <span className="hero__line">
            <span>
              <em>Motors</em>
            </span>
          </span>
        </h1>
        <div className="hero__row" data-hero>
          <p className="hero__sub">Clear estimates. Genuine spares. Honest work for scooters, commuters and sports bikes.</p>
          <div className="hero__actions">
            <Magnet radius={60}>
              <a href="#book" className="btn">
                Book via WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </Magnet>
            <a href={`tel:+${PHONE}`} className="btn btn--ghost">
              Call the workshop
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
