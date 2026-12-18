import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { BAYS } from '../lib/data.ts';
import Geometry from './Geometry.tsx';

/**
 * "Bikes we service": a centred column of photo cards scrolls past a sticky frame of
 * construction lines and corner captions. The bottom-left caption shifts gear as each card passes.
 */
export default function GarageBay() {
  const root = useRef<HTMLElement>(null);
  const [gear, setGear] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const cards = q('.col-card') as HTMLElement[];
        const triggers = cards.map((card, i) =>
          ScrollTrigger.create({ trigger: card, start: 'top 60%', end: 'bottom 40%', onToggle: self => self.isActive && setGear(i) })
        );
        cards.forEach(card => {
          const img = card.querySelector('.photo');
          gsap.fromTo(card, { clipPath: 'inset(18% 10% 18% 10%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 35%', scrub: true } });
          gsap.fromTo(img, { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
          gsap.from(card.querySelectorAll('.col-meta > *'), { y: 18, opacity: 0, duration: 0.9, ease: THROTTLE, stagger: 0.06, scrollTrigger: { trigger: card, start: 'top 70%', once: true } });
        });
        gsap.to(q('.geo-unit'), { rotation: 90, svgOrigin: '720 450', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
        return () => triggers.forEach(t => t.kill());
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="bikes" className="collection tone-light" aria-labelledby="bikes-title">
      <div className="collection-frame" aria-hidden="true">
        <Geometry variant="single" />
        <p className="corner tl">Bikes we service</p>
        <p className="corner tr">
          Every make.
          <br />
          Every model.
          <br />
          One workshop.
        </p>
        <div className="corner bl">
          <p className="gear-readout">
            Gear <b key={gear}>{BAYS[gear].gear}</b>
          </p>
          <div className="gear-track">
            {BAYS.map((b, i) => (
              <i key={b.gear} className={i <= gear ? 'is-on' : ''} />
            ))}
          </div>
        </div>
        <p className="corner br">
          Compatibility and parts
          <br />
          confirmed when you book.
        </p>
      </div>

      <div className="collection-col">
        <h2 id="bikes-title" className="collection-title">
          Bikes we
          <br />
          service.
        </h2>
        {BAYS.map((bay, i) => (
          <article key={bay.gear} className="col-card" aria-labelledby={`bay-${i}`}>
            <div className="col-photo">
              <img className={`photo${i === 2 ? ' is-colour' : ''}`} src={bay.img} alt={bay.alt} width={bay.w} height={bay.h} loading="lazy" />
            </div>
            <div className="col-meta">
              <p className="mono-cap flex justify-between">
                <span>0{i + 1}</span>
                <span>Gear {bay.gear}</span>
              </p>
              <h3 id={`bay-${i}`} className="col-title">
                {bay.title}
              </h3>
              <p className="col-body">{bay.body}</p>
              <ul className="col-models" aria-label={`${bay.title} we service`}>
                {bay.models.map(m => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
