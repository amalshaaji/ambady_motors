import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK, THROTTLE } from '../lib/motion.ts';
import { FAQS, MAPS_URL, MAP_EMBED, PHONE, PHONE_DISPLAY, REVIEW_URL } from '../lib/data.ts';
import SplitReveal from './bits/SplitReveal.tsx';

function useRise(scope: React.RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-rise]', scope.current).forEach(el => {
          gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: THROTTLE, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
        });
      });
      return () => mm.revert();
    },
    { scope }
  );
}

export function Faq() {
  const root = useRef<HTMLElement>(null);
  useRise(root);
  return (
    <section ref={root} id="faq" className="section grid gap-12 border-t border-steel lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="faq-title">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">
          <span className="tick" aria-hidden="true" /> Before your visit
        </p>
        <h2 id="faq-title" className="section-title">
          <SplitReveal text="A few questions." by="words" className="block" />
          <SplitReveal text="Clear answers." by="words" className="block text-racing" delay={0.1} />
        </h2>
        <p className="mt-6 text-zinc-400">Everything you need to plan your next service.</p>
      </div>
      <div>
        {FAQS.map(([q, a], i) => (
          <details key={q} className="faq group border-t border-steel last:border-b" data-rise>
            <summary className="grid cursor-pointer list-none grid-cols-[36px_1fr_20px] items-center gap-4 py-6">
              <span className="font-mono text-xs text-racing">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-lg text-zinc-100 transition-colors group-hover:text-racing">{q}</span>
              <span className="faq-plus" aria-hidden="true" />
            </summary>
            <p className="max-w-[68ch] pb-6 pl-[52px] text-zinc-400">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Workshop() {
  const root = useRef<HTMLElement>(null);
  useRise(root);
  return (
    <section ref={root} id="workshop" className="section grid items-center gap-12 border-t border-steel lg:grid-cols-[0.9fr_1.1fr]" aria-labelledby="workshop-title">
      <div>
        <p className="eyebrow">
          <span className="tick" aria-hidden="true" /> 05 / Your neighbourhood workshop
        </p>
        <h2 id="workshop-title" className="section-title">
          <SplitReveal text="Find us." by="words" className="block" />
          <SplitReveal text="Get road-ready." by="words" className="block text-racing" delay={0.1} />
        </h2>
        <address className="mt-8 not-italic text-lg text-zinc-300" data-rise>
          <strong className="block font-display text-3xl uppercase text-titanium">Ambady Motors</strong>
          Thiruvambady
          <br />
          Alappuzha, Kerala 688001, India
        </address>
        <table className="mt-8 w-full max-w-md" data-rise>
          <caption className="pb-3 text-left font-mono text-xs uppercase tracking-[0.2em] text-racing">Workshop operating hours</caption>
          <tbody>
            <tr className="border-t border-steel">
              <th scope="row" className="py-4 text-left font-medium text-zinc-200">
                Monday – Saturday
              </th>
              <td className="py-4 text-right font-mono text-zinc-100">10 AM–7:30 PM</td>
            </tr>
            <tr className="border-y border-steel">
              <th scope="row" className="py-4 text-left font-medium text-zinc-200">
                Sunday
              </th>
              <td className="py-4 text-right font-mono text-redline">Closed</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-4 text-xs text-zinc-500">All times are in India Standard Time. Holiday hours may differ; call ahead on public holidays.</p>
        <div className="mt-8 flex flex-wrap gap-3" data-rise>
          <a className="btn" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            Get directions <span aria-hidden="true">↗</span>
          </a>
          <a className="btn btn-ghost" href={`tel:+${PHONE}`}>
            Call the workshop <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="border border-steel bg-gunmetal p-3" data-wipe>
        <div className="flex justify-between px-1 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          <span className="text-racing">Workshop location</span>
          <span>Alappuzha / Kerala</span>
        </div>
        <iframe className="map-embed h-[clamp(320px,36vw,480px)] w-full border-0" title="Ambady Motors location in Thiruvambady, Alappuzha" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </section>
  );
}

/** Full-bleed closing call to action, with the Google review link. */
export function Reviews() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo('.cta .photo', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } });
        gsap.from('.cta [data-rise]', { y: 30, opacity: 0, duration: 1.1, ease: THROTTLE, stagger: 0.1, scrollTrigger: { trigger: root.current, start: 'top 55%', once: true } });
      });
      return () => mm.revert();
    },
    { scope: root }
  );
  return (
    <section ref={root} id="reviews" className="cta tone-dark" aria-labelledby="reviews-title">
      <div className="cta-photo" aria-hidden="true">
        <picture>
          <source media="(max-width: 699px)" srcSet="/assets/sports-motorcycles-mobile.webp" />
          <img className="photo" src="/assets/sports-motorcycles.webp" alt="" width="687" height="1031" loading="lazy" />
        </picture>
      </div>
      <p className="corner tl">
        Every service
        <br />
        starts with a chat.
      </p>
      <p className="corner tr">
        Local roots.
        <br />
        Honest work.
      </p>
      <div className="cta-copy">
        <h2 id="reviews-title" className="section-title" data-rise>
          Ready to ride
          <br />
          better?
        </h2>
        <div className="mt-8 flex flex-wrap gap-3" data-rise>
          <a className="btn" href="#book">
            Get an estimate <span aria-hidden="true">↗</span>
          </a>
          <a className="btn btn-ghost" href={REVIEW_URL} target="_blank" rel="noopener noreferrer">
            Review us on Google <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="mt-4 max-w-[46ch] text-sm text-zinc-400" data-rise>
          Visited Ambady Motors? An honest Google review helps other riders choose their local workshop. A Google account may be required.
        </p>
      </div>
      <p className="corner br">
        One visit can
        <br />
        change how it rides.
      </p>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer tone-dark">
      <div className="mx-auto flex max-w-[var(--max)] flex-wrap justify-between gap-6 px-[var(--pad)] pt-16">
        <p className="mono-cap">
          Precision care.
          <br />
          Local roots.
        </p>
        <p className="mono-cap text-right">
          Keeping Alappuzha
          <br />
          moving since day one.
        </p>
      </div>
      <p className="footer-word" aria-hidden="true">
        Ambady Motors
      </p>
      <nav aria-label="Footer" className="footer-nav">
        {[
          ['#bikes', 'Bikes we service'],
          ['#services', 'Services'],
          ['#diagnostics', 'Inspection'],
          ['#book', 'Book a service'],
          ['#faq', 'FAQs'],
          ['#workshop', 'Find us'],
          ['#reviews', 'Leave a review']
        ].map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <div className="footer-contact">
        <span>Thiruvambady, Alappuzha, Kerala 688001</span>
        <a href={`tel:+${PHONE}`}>Call {PHONE_DISPLAY} ↗</a>
        <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer">
          WhatsApp the workshop ↗
        </a>
      </div>
      <div className="mx-auto flex max-w-[var(--max)] flex-wrap justify-between gap-4 px-[var(--pad)] pb-8 pt-10 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
        <span>
          © <span data-year>{new Date().getFullYear()}</span> Ambady Motors. All rights reserved.
        </span>
        <span>Built for the everyday ride.</span>
      </div>
    </footer>
  );
}
