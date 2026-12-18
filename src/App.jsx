import { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Booking from './components/Booking.jsx';
import SplitText from './components/reactbits/SplitText.jsx';
import SpotlightCard from './components/reactbits/SpotlightCard.jsx';
import ClickSpark from './components/reactbits/ClickSpark.jsx';
import Magnet from './components/reactbits/Magnet.jsx';
import LogoLoop from './components/reactbits/LogoLoop.jsx';
import useSiteMotion from './lib/useSiteMotion.js';
import {
  BRANDS,
  FAQS,
  MAPS_URL,
  MAP_EMBED,
  PHONE,
  PHONE_DISPLAY,
  QUICK_SERVICES,
  QUICK_WHATSAPP,
  REVIEW_URL,
  SERVICES,
  SERVICE_OPTIONS,
  STANDARDS,
  STATS,
  TICKER,
  VALUES
} from './lib/data.js';

const BUILD_YEAR = new Date().getFullYear();
const SPARK = { sparkColor: ['#ff2a2a', '#ffffff'], sparkCount: 10, sparkRadius: 34, style: { width: 'auto', height: 'auto', display: 'inline-block' } };

const BRAND_LOGOS = BRANDS.map(b => ({ title: b.name, color: b.color }));
const renderBrand = item => (
  <span className="brand" style={{ '--brand': item.color }}>
    <i aria-hidden="true" />
    {item.title}
  </span>
);

function Eyebrow({ children }) {
  return (
    <p className="eyebrow" data-reveal>
      <span className="stripes" aria-hidden="true" /> {children}
    </p>
  );
}

export default function App() {
  const rootRef = useRef(null);
  const modelRef = useRef(null);
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => {
    setYear(new Date().getFullYear());
    window.__ambadyReady = true;
  }, []);
  useSiteMotion(rootRef);

  // Service links stay plain #booking anchors; with JavaScript they also preselect the service.
  const pick = value => () => {
    setService(value);
    requestAnimationFrame(() => modelRef.current?.focus({ preventScroll: true }));
  };

  return (
    <div ref={rootRef} className="site" id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <Header />

      <main id="main">
        {/* HERO */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-media" aria-hidden="true">
            <picture>
              <source media="(max-width: 699px)" srcSet="/assets/motorcycle-riders-mobile.webp" />
              <img src="/assets/motorcycle-riders.webp" alt="" width="1125" height="750" fetchPriority="high" />
            </picture>
          </div>
          <div className="hero-speed" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="hero-inner">
            <p className="eyebrow hero-eyebrow" data-hero>
              <span className="stripes" aria-hidden="true" /> Thiruvampady, Alappuzha · Multi-brand two-wheeler specialists
            </p>
            <h1 id="hero-title" className="hero-title" aria-label="25+ years of two-wheeler care.">
              <SplitText tag="span" text="25+ years of" className="hero-line" splitType="chars" delay={28} duration={0.9} trigger="load" textAlign="left" effect="rise" mask />
              <SplitText tag="span" text="two-wheeler care." className="hero-line hero-line-accent" splitType="chars" delay={28} duration={0.9} trigger="load" textAlign="left" effect="rise" mask />
            </h1>
            <div className="hero-bottom">
              <div className="hero-copy" data-hero>
                <p className="hero-sub">Experienced hands. Clear estimates. Care for your everyday ride.</p>
                <p className="hero-intro">From your daily commute to the long way home. Expert multi-brand service that keeps you moving.</p>
                <div className="actions">
                  <Magnet padding={60} magnetStrength={5}>
                    <ClickSpark {...SPARK}>
                      <a href="#booking" className="button">
                        Book via WhatsApp <span aria-hidden="true">↗</span>
                      </a>
                    </ClickSpark>
                  </Magnet>
                  <a className="button button-ghost" href="#services">
                    Explore services <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
              <nav className="hero-rail" aria-label="Quick service booking">
                {QUICK_SERVICES.map(item => (
                  <a key={item.value} href="#booking" onClick={pick(item.value)} data-hero>
                    <span className="rail-label">{item.label}</span>
                    <strong>{item.title}</strong>
                    <span className="rail-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map(copy => (
              <div className="ticker-group" key={copy}>
                {TICKER.map(item => (
                  <span key={item}>
                    {item}
                    <i />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* STATS */}
        <section className="stats" aria-label="Ambady Motors at a glance">
          {STATS.map(stat => (
            <div className="stat" key={stat.label} data-reveal>
              <p className="stat-value">
                {stat.prefix}
                <span data-count={stat.value}>{stat.value}</span>
                {stat.suffix}
              </p>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* ABOUT */}
        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="about-head">
            <Eyebrow>Local roots. Everyday riders.</Eyebrow>
            <h2 id="about-title" data-reveal>
              Your neighbourhood
              <br />
              <em>workshop.</em>
            </h2>
            <figure className="about-photo" data-reveal>
              <img src="/assets/neon-garage-hero.webp" srcSet="/assets/neon-garage-mobile.webp 640w, /assets/neon-garage-hero.webp 1200w" sizes="(max-width: 900px) 92vw, 40vw" alt="Neon garage sign glowing on a brick wall" width="1200" height="800" loading="lazy" />
            </figure>
          </div>
          <div className="about-body">
            <p className="about-statement" data-scrub>
              With over 25 years in the two-wheeler service and repair field, we help local riders look after the motorcycles and scooters they depend on every day.
            </p>
            <p className="about-text" data-reveal>
              Ambady Motors is a two-wheeler repair and service workshop in Thiruvambady, Alappuzha. From routine servicing and oil changes to diagnosing a problem, our approach starts with understanding your concerns. Tell us what you’ve noticed, and we’ll discuss the checks, repair options and estimate before work begins.
            </p>
            <div className="values">
              {VALUES.map(v => (
                <div className="value" key={v.label} data-reveal>
                  <span>{v.label}</span>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </div>
              ))}
            </div>
            <a className="text-link" href="#booking" data-reveal>
              Tell us about your ride <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section services" aria-labelledby="services-title">
          <div className="section-head">
            <div>
              <Eyebrow>01 / What we do</Eyebrow>
              <h2 id="services-title" data-reveal>
                Built around <em>your ride.</em>
              </h2>
            </div>
            <p className="lead" data-reveal>
              The right tools. The right attention. Complete care, under one roof.
            </p>
          </div>
          <div className="service-grid">
            {SERVICES.map((s, i) => (
              <SpotlightCard key={s.value} className="service-card" spotlightColor="#ff2a2a" intensity={0.22} spotlightSize={320} borderGlow={0.9} data-card>
                <a href="#booking" className="service-link" onClick={pick(s.value)}>
                  <div className="service-top">
                    <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden="true">
                      <path d={s.icon} />
                    </svg>
                    <span className="service-number" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <div className="service-bottom">
                    <span className="tag">{s.tag}</span>
                    <span className="card-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </a>
              </SpotlightCard>
            ))}
          </div>
          <p className="fine" data-reveal>
            Turnaround depends on inspection, workload and parts availability.
          </p>
        </section>

        {/* STANDARDS */}
        <section id="why-ambady" className="section standards" aria-labelledby="standards-title">
          <div className="standards-media" aria-hidden="true">
            <img src="/assets/sports-motorcycles.webp" srcSet="/assets/sports-motorcycles-mobile.webp 460w, /assets/sports-motorcycles.webp 687w" sizes="(max-width: 900px) 92vw, 34vw" alt="" width="687" height="1031" loading="lazy" />
            <span className="standards-badge">
              <b>₹250</b>
              OBD scan from
              <small>incl. labour &amp; tax</small>
            </span>
          </div>
          <div className="standards-body">
            <Eyebrow>Alappuzha service standards</Eyebrow>
            <h2 id="standards-title" data-reveal>
              Why riders trust
              <br />
              <em>Ambady Motors.</em>
            </h2>
            <p className="lead" data-reveal>
              25+ years of experience, modern diagnostics and a clear conversation about your repair.
            </p>
            <dl className="standards-list">
              {STANDARDS.map((row, i) => (
                <div className="standard" key={row.feature} data-standard>
                  <span className="standard-index" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <dt>{row.feature}</dt>
                  <dd>
                    <strong>{row.ours}</strong>
                    <span>{row.meaning}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="fine" data-reveal>
              Service timing depends on the bike, inspection, parts and workshop availability. Confirm your estimate and slot with us.
            </p>
            <ClickSpark {...SPARK}>
              <a href={QUICK_WHATSAPP} target="_blank" rel="noopener noreferrer" className="button">
                Book your service on WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </ClickSpark>
          </div>
        </section>

        {/* BRANDS */}
        <section id="brands" className="brands" aria-labelledby="brands-title">
          <div className="brands-head">
            <Eyebrow>One workshop. Every kind of rider.</Eyebrow>
            <h2 id="brands-title" className="sr-only">
              Brands we service
            </h2>
          </div>
          <LogoLoop
            logos={BRAND_LOGOS}
            renderItem={renderBrand}
            speed={70}
            gap={72}
            logoHeight={72}
            pauseOnHover
            fadeOut
            scaleOnHover
            ariaLabel="Motorcycle and scooter brands we service"
          />
          <p className="brand-note">Service compatibility depends on model and parts availability. Brand names identify the vehicles serviced; no manufacturer affiliation is implied.</p>
        </section>

        <Booking service={service} onServiceChange={setService} modelRef={modelRef} />

        {/* FAQ */}
        <section id="faq" className="section faq" aria-labelledby="faq-title">
          <div className="faq-head">
            <Eyebrow>Before your visit</Eyebrow>
            <h2 id="faq-title" data-reveal>
              A few questions.
              <br />
              <em>Clear answers.</em>
            </h2>
            <p className="lead" data-reveal>
              Everything you need to plan your next service.
            </p>
            <a className="text-link" href="#booking" data-reveal>
              Have another question? Ask us <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="faq-list">
            {FAQS.map(([q, a], i) => (
              <details key={q} data-reveal>
                <summary>
                  <span className="faq-index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="faq-q">{q}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* WORKSHOP */}
        <section id="workshop" className="section workshop" aria-labelledby="workshop-title">
          <div className="workshop-info">
            <Eyebrow>03 / Your neighbourhood workshop</Eyebrow>
            <h2 id="workshop-title" data-reveal>
              Find us.
              <br />
              <em>Get road-ready.</em>
            </h2>
            <address className="workshop-address" data-reveal>
              <strong>Ambady Motors</strong>
              Thiruvambady
              <br />
              Alappuzha, Kerala 688001, India
            </address>
            <table className="hours" data-reveal>
              <caption>Workshop operating hours</caption>
              <tbody>
                <tr>
                  <th scope="row">Monday – Saturday</th>
                  <td>10 AM–7:30 PM</td>
                </tr>
                <tr>
                  <th scope="row">Sunday</th>
                  <td>Closed</td>
                </tr>
              </tbody>
            </table>
            <p className="fine" data-reveal>
              All times are in India Standard Time. Holiday hours may differ; call ahead on public holidays.
            </p>
            <div className="actions" data-reveal>
              <a className="button" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                Get directions <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-ghost" href={`tel:+${PHONE}`}>
                Call the workshop <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="map-card" data-reveal>
            <div className="map-card-top">
              <span>The workshop</span>
              <span>Alappuzha / Kerala</span>
            </div>
            <iframe className="map-embed" title="Ambady Motors location in Thiruvambady, Alappuzha" src={MAP_EMBED} width="600" height="420" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </section>
      </main>

      {/* REVIEWS */}
      <section id="reviews" className="reviews" aria-labelledby="reviews-title">
        <div>
          <Eyebrow>Your ride. Your experience.</Eyebrow>
          <h2 id="reviews-title" data-reveal>
            How did <em>we do?</em>
          </h2>
          <p className="lead" data-reveal>
            Visited Ambady Motors? Share an honest review to help other riders choose their local workshop.
          </p>
        </div>
        <div className="review-action" data-reveal>
          <ClickSpark {...SPARK}>
            <a className="button button-light" href={REVIEW_URL} target="_blank" rel="noopener noreferrer">
              Review us on Google <span aria-hidden="true">↗</span>
            </a>
          </ClickSpark>
          <p className="fine">Write a review directly on Google. A Google account may be required.</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <a href="#top" className="logo" aria-label="Ambady Motors home">
              <img src="/assets/ambady-logo.webp" alt="Ambady Motors — Two Wheeler Garage" width="1251" height="214" loading="lazy" />
            </a>
            <p className="muted">
              Precision care. Local roots.
              <br />
              Keeping Alappuzha moving.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="footer-label">Explore</p>
            <a href="#faq">FAQs</a>
            <a href="#about">About Ambady Motors</a>
            <a href="#services">Our services</a>
            <a href="#brands">Brands we service</a>
            <a href="#booking">Book a service</a>
            <a href="#reviews">Leave a review</a>
          </nav>
          <div>
            <p className="footer-label">Come say hello</p>
            <p>
              Thiruvambady
              <br />
              Alappuzha, Kerala 688001
            </p>
            <a href={`tel:+${PHONE}`}>Call {PHONE_DISPLAY} ↗</a>
            <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer">
              WhatsApp the workshop ↗
            </a>
          </div>
        </div>
        <p className="footer-word" aria-hidden="true">
          Ambady Motors
        </p>
        <div className="copyright">
          <span>© {year} Ambady Motors. All rights reserved.</span>
          <span>Built for the everyday ride.</span>
        </div>
      </footer>
    </div>
  );
}
