import { FAQS, MAPS_URL, MAP_EMBED, PHONE, PHONE_DISPLAY, REVIEW_URL } from '../lib/data.ts';

export function Faq() {
  return (
    <section id="faq" className="sec tone-dark" aria-labelledby="faq-title">
      <div className="wrap faq-wrap">
        <div className="faq-side" data-reveal>
          <p className="eyebrow">Before your visit</p>
          <h2 id="faq-title" className="section-title">
            A few questions. <em>Clear answers.</em>
          </h2>
          <p className="lede">Everything you need to plan your next service.</p>
        </div>
        <div data-stagger>
          {FAQS.map(([q, a], i) => (
            <details key={q}>
              <summary>
                <span className="faq__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="faq__q">{q}</span>
                <span className="faq__plus" aria-hidden="true" />
              </summary>
              <p className="faq__a">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Workshop() {
  return (
    <section id="workshop" className="sec tone-light" aria-labelledby="workshop-title">
      <div className="wrap visit">
        <div data-reveal>
          <p className="eyebrow">Find us</p>
          <h2 id="workshop-title" className="section-title">
            Get <em>road-ready.</em>
          </h2>
          <address>
            <strong>Ambady Motors</strong>
            Thiruvambady
            <br />
            Alappuzha, Kerala 688001, India
          </address>
          <table className="hours" data-reveal>
            <caption className="label">Workshop operating hours</caption>
            <tbody>
              <tr>
                <th scope="row">Monday to Saturday</th>
                <td>10 AM to 7:30 PM</td>
              </tr>
              <tr>
                <th scope="row">Sunday</th>
                <td>Closed</td>
              </tr>
            </tbody>
          </table>
          <p className="hours-note">All times are in India Standard Time. Holiday hours may differ; call ahead on public holidays.</p>
          <div className="btn-row">
            <a className="btn" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Get directions <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn--ghost" href={`tel:+${PHONE}`}>
              Call the workshop
            </a>
          </div>
        </div>
        <div className="map" data-reveal>
          <div className="map__bar">
            <span>Workshop location</span>
            <span>Alappuzha, Kerala</span>
          </div>
          <iframe title="Ambady Motors location in Thiruvambady, Alappuzha" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}

/** Closing band with the booking call to action and the Google review link. */
export function Reviews() {
  return (
    <section id="reviews" className="cta tone-dark" aria-labelledby="reviews-title">
      <div className="cta__media" aria-hidden="true" data-parallax>
        <picture>
          <source media="(max-width: 699px)" srcSet="/assets/photos/cta-mobile.webp" />
          <img src="/assets/photos/cta.webp" alt="" width="1920" height="1280" loading="lazy" />
        </picture>
      </div>
      <div className="wrap">
        <div className="cta__copy" data-reveal>
          <p className="eyebrow">Ready when you are</p>
          <h2 id="reviews-title" className="section-title">
            Ready to ride <em>better?</em>
          </h2>
          <div className="btn-row">
            <a className="btn" href="#book">
              Get an estimate <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn--ghost" href={REVIEW_URL} target="_blank" rel="noopener noreferrer">
              Review us on Google <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="cta__note">Visited Ambady Motors? An honest Google review helps other riders choose their local workshop. A Google account may be required.</p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__top">
        <p className="label">
          Precision care.
          <br />
          Local roots.
        </p>
        <p className="label">
          Keeping Alappuzha
          <br />
          moving since day one.
        </p>
      </div>
      <p className="foot__word" aria-hidden="true">
        Ambady Motors
      </p>
      <nav aria-label="Footer" className="foot__nav">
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
      <div className="foot__contact">
        <span>Thiruvambady, Alappuzha, Kerala 688001</span>
        <a href={`tel:+${PHONE}`}>Call {PHONE_DISPLAY}</a>
        <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer">
          WhatsApp the workshop ↗
        </a>
      </div>
      <div className="foot__legal">
        <span>
          © <span data-year>{new Date().getFullYear()}</span> Ambady Motors. All rights reserved.
        </span>
        <span>Built for the everyday ride.</span>
      </div>
    </footer>
  );
}
