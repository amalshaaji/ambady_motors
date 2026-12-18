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

export function Reviews() {
  return (
    <section id="reviews" className="reviews mx-auto mb-24 grid max-w-[var(--max)] items-end gap-10 px-[var(--pad)] py-16 md:grid-cols-[1.3fr_1fr]" aria-labelledby="reviews-title">
      <div>
        <p className="eyebrow">
          <span className="tick" aria-hidden="true" /> Your ride. Your experience.
        </p>
        <h2 id="reviews-title" className="section-title">
          How did <span className="text-racing">we do?</span>
        </h2>
        <p className="mt-5 max-w-[48ch] text-zinc-400">Visited Ambady Motors? Share an honest review to help other riders choose their local workshop.</p>
      </div>
      <div>
        <a className="btn" href={REVIEW_URL} target="_blank" rel="noopener noreferrer">
          Review us on Google <span aria-hidden="true">↗</span>
        </a>
        <p className="mt-3 text-xs text-zinc-500">Write a review directly on Google. A Google account may be required.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-steel px-[var(--pad)] pb-8 pt-16">
      <div className="mx-auto grid max-w-[var(--max)] gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img className="mb-5 w-[210px] mix-blend-lighten" src="/assets/ambady-logo.webp" alt="Ambady Motors — Two Wheeler Garage" width="1251" height="214" loading="lazy" />
          <p className="text-zinc-400">
            Precision care. Local roots.
            <br />
            Keeping Alappuzha moving.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-2 text-zinc-300">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-racing">Explore</p>
          {[
            ['#bikes', 'Bikes we service'],
            ['#services', 'Our services'],
            ['#diagnostics', 'Inspection checklist'],
            ['#book', 'Book a service'],
            ['#faq', 'FAQs'],
            ['#reviews', 'Leave a review']
          ].map(([href, label]) => (
            <a key={href} href={href} className="transition-colors hover:text-racing">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-2 text-zinc-300">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-racing">Come say hello</p>
          <p>
            Thiruvambady
            <br />
            Alappuzha, Kerala 688001
          </p>
          <a href={`tel:+${PHONE}`} className="transition-colors hover:text-racing">
            Call {PHONE_DISPLAY} ↗
          </a>
          <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-racing">
            WhatsApp the workshop ↗
          </a>
        </div>
      </div>
      <p className="footer-word font-display" aria-hidden="true">
        Ambady Motors
      </p>
      <div className="mx-auto flex max-w-[var(--max)] flex-wrap justify-between gap-4 border-t border-steel pt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">
        <span>
          © <span data-year>{new Date().getFullYear()}</span> Ambady Motors. All rights reserved.
        </span>
        <span>Built for the everyday ride.</span>
      </div>
    </footer>
  );
}
