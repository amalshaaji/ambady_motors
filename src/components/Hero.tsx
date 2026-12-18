import { useRef } from 'react';
import { gsap, useGSAP, introReady, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { PHONE } from '../lib/data.ts';
import SplitReveal from './bits/SplitReveal.tsx';
import Magnet from './bits/Magnet.tsx';
import Geometry from './Geometry.tsx';

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const lines = gsap.utils.toArray<SVGGeometryElement>('.geo-line', root.current);
        lines.forEach(l => {
          const len = l.getTotalLength();
          gsap.set(l, { strokeDasharray: len, strokeDashoffset: len });
        });
        const tl = gsap.timeline({ paused: true, defaults: { ease: THROTTLE } });
        tl.fromTo(q('.hero-photo'), { scale: 1.18 }, { scale: 1, duration: 2.4 }, 0)
          .to(lines, { strokeDashoffset: 0, duration: 2.2, stagger: 0.06, ease: 'power2.inOut' }, 0.2)
          .fromTo(q('[data-hero-fade]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.06 }, 0.7);
        introReady.then(() => tl.play());

        // Geometry drifts against the cursor for depth.
        const geo = root.current!.querySelector<SVGElement>('.geometry');
        const gx = gsap.quickTo(geo, 'x', { duration: 1.2, ease: 'power3.out' });
        const gy = gsap.quickTo(geo, 'y', { duration: 1.2, ease: 'power3.out' });
        const onMove = (e: PointerEvent) => {
          gx((e.clientX / innerWidth - 0.5) * -28);
          gy((e.clientY / innerHeight - 0.5) * -20);
        };
        if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', onMove, { passive: true });

        // Scrolling away: the photo pushes in, the title lifts, the geometry turns.
        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to(q('.hero-photo-wrap'), { scale: 1.15, ease: 'none', scrollTrigger: st });
        gsap.to(q('.hero-center'), { yPercent: -60, opacity: 0, ease: 'none', scrollTrigger: st });
        gsap.to(q('.geo-unit'), { rotation: 45, svgOrigin: '720 450', ease: 'none', scrollTrigger: st });

        return () => removeEventListener('pointermove', onMove);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="hero tone-dark" aria-labelledby="hero-title">
      <div className="hero-photo-wrap" aria-hidden="true">
        <picture>
          <source media="(max-width: 699px)" srcSet="/assets/motorcycle-riders-mobile.webp" />
          <img className="hero-photo photo" src="/assets/motorcycle-riders.webp" alt="" width="1125" height="750" fetchPriority="high" />
        </picture>
      </div>
      <Geometry />

      <div className="hero-center">
        <h1 id="hero-title">
          <SplitReveal text="Ambady Motors" trigger="intro" className="hero-word" />
          <span className="hero-sub" data-hero-fade>
            Precision care for every ride in Alappuzha
          </span>
        </h1>
      </div>

      <p className="corner tl" data-hero-fade>
        Thiruvambady,
        <br />
        Alappuzha, Kerala.
      </p>
      <p className="corner tr" data-hero-fade>
        Multi-brand two-wheeler
        <br />
        garage. 25+ years
        <br />
        on the tools.
      </p>
      <div className="corner bl" data-hero-fade>
        <div className="mb-5 grid justify-items-start gap-2">
          <Magnet radius={60}>
            <a href="#book" className="btn">
              Book via WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </Magnet>
          <a href={`tel:+${PHONE}`} className="btn btn-ghost">
            Call the workshop <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p>
          Clear estimates.
          <br />
          Genuine spares.
        </p>
      </div>
      <p className="corner br" data-hero-fade>
        Scroll
        <br />
        to start the engine ↓
      </p>
    </section>
  );
}
