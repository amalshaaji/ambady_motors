import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { BAYS } from '../lib/data.ts';

/**
 * "Bikes we service": all four categories sit side by side in a 2 x 2 grid of cards.
 * Each card has a photo with its gear numeral set over it, then the category and its models.
 * Everything is in the markup at once, so the pre-rendered HTML and screen readers see every category.
 * On scroll, the heading lifts in and each card unfolds: a red rule draws across, the photo settles
 * from a close crop, the gear numeral rises, then the text and models follow. Off for reduced motion.
 */
export default function BikesGrid() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        gsap.from(q('.bg-head > *'), {
          y: 28,
          opacity: 0,
          duration: 1,
          ease: THROTTLE,
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: 'top 75%', once: true }
        });
        (q('.bg-card') as HTMLElement[]).forEach(card => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 85%', once: true } });
          tl.from(card, { clipPath: 'inset(12% 8% 12% 8%)', opacity: 0, duration: 1.1, ease: THROTTLE })
            .from(card.querySelector('.bg-rule'), { scaleX: 0, duration: 0.9, ease: THROTTLE }, 0)
            .from(card.querySelector('.photo'), { scale: 1.25, duration: 1.6, ease: THROTTLE }, 0)
            .from(card.querySelector('.bg-gear'), { yPercent: 40, opacity: 0, duration: 0.9, ease: THROTTLE }, 0.2)
            .from(card.querySelectorAll('.bg-meta > *'), { y: 18, opacity: 0, duration: 0.8, stagger: 0.07, ease: THROTTLE }, 0.25)
            .from(card.querySelectorAll('.bg-models li'), { opacity: 0, x: -8, duration: 0.5, stagger: 0.04 }, 0.5);
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="bikes" className="bg-sec tone-light" aria-labelledby="bikes-title">
      <div className="bg-inner">
        <header className="bg-head">
          <h2 id="bikes-title" className="section-title">
            Bikes we
            <br />
            service.
          </h2>
          <p className="bg-lede">
            Every make.
            <br />
            Every model.
            <br />
            One workshop.
          </p>
        </header>

        <div className="bg-grid">
          {BAYS.map((b, i) => (
            <article key={b.gear} className="bg-card" aria-labelledby={`bg-title-${i}`}>
              <span className="bg-rule" aria-hidden="true" />
              <div className="bg-photo">
                <img className="photo" src={b.img} alt={b.alt} width={b.w} height={b.h} loading="lazy" />
                <span className="bg-gear" aria-hidden="true">
                  {b.gear}
                </span>
              </div>
              <div className="bg-meta">
                <p className="bg-cap">
                  <span>0{i + 1}</span>
                  <span>Gear {b.gear}</span>
                </p>
                <h3 id={`bg-title-${i}`} className="bg-title">
                  {b.title}
                </h3>
                <p className="bg-body">{b.body}</p>
                <ul className="bg-models" aria-label={`${b.title} we service`}>
                  {b.models.map(m => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="bg-note">Compatibility and parts confirmed when you book.</p>
      </div>
    </section>
  );
}
