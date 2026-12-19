import { useEffect, useState } from 'react'
import { divisions, groups, maps, number, phone, processSteps, type Panel } from './lib/workshop'
import { useChoreography } from './lib/useChoreography'
import { Arrow, Brand, Drawing, Photo } from './components/Elements'
import { ServiceIndex } from './components/ServiceIndex'
import { Drawer, links } from './components/Drawer'

import { Visit } from './components/Visit'
import { Hero } from './components/Hero'

function Divisions({ open }: { open: (panel: Panel) => void }) {
  return <section id="services" aria-label="Service divisions">
    {divisions.map((division, i) => <article key={division.id} id={division.id} className="division" data-parallax>
      <div className="division-frame frame">
        <Photo name={division.photo} alt={division.alt} />
        <div className="division-grid gutter">
          <div className="division-head flex items-end">
            <span className="mono">{number(i + 1)}</span>
            <span className="eyebrow">Service Division</span>
          </div>
          <div className="division-main" data-rise>
            <h2>{division.title}</h2>
            <p>{division.intro}</p>
            <button className="pill" onClick={() => open({ kind: 'division', division })}>Explore Division <Arrow /></button>
          </div>
          <button className="checklist" onClick={() => open({ kind: 'checklist', division })}>
            <span>Service Checklist<small className="mono">View / PDF <Arrow direction="out" /></small></span>
            <svg viewBox="0 0 48 60" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M3 2h32l10 10v46H3zM35 2v11h10M9 12h16"/>
              {[22,34,46].map(y => <path key={y} transform={'translate(9 ' + y + ')'} d="m0 1 3 3 5-6M12 1h17M12 5h12" />)}
            </svg>
          </button>
        </div>
      </div>
    </article>)}
  </section>
}

function Footer({ book }: { book: () => void }) {
  return <footer id="contact" className="gutter">
    <a href="#top" className="return-mark" aria-label="Back to top"><svg viewBox="0 0 320 408" aria-hidden="true"><path fill="currentColor" d="M0 0H320V76H183Q143 76 172 105L292 225 240 278 105 143Q76 114 76 154V408H0Z"/></svg></a>
    <div className="footer-top flex items-center justify-between">
      <h2>Book a service bay<span className="accent">.</span></h2>
      <button className="pill" onClick={book}>Book Bay <Arrow direction="out" /></button>
    </div>
    <div className="footer-grid grid grid-cols-2 lg:grid-cols-4">
      <section><Drawing index={0} /><h3>Workshop</h3><address>Ambady Motors, Thiruvampady, Alappuzha, Kerala 688001</address></section>
      <section><Drawing index={1} /><h3>Bay Hours</h3><p>Mon–Sat<br/>9:00 AM – 7:00 PM<br/>Sunday closed</p></section>
      <section><Drawing index={2} /><h3>Contact</h3><a href={'tel:+' + phone}>+91 92493 44804</a><br/><a href={'https://wa.me/' + phone}>WhatsApp <Arrow direction="out" /></a></section>
      <section><Drawing index={3} /><h3>Directions</h3><a href={maps} target="_blank" rel="noreferrer">Google Maps <Arrow direction="out" /></a></section>
    </div>
    <div className="footer-bottom flex justify-between items-center">
      <Brand /><nav className="flex flex-wrap">{[...links, ["Find Us","location"], ["Reviews","reviews"], ["FAQ","faq"]].map(([name,id]) => <a href={'#' + id} key={id}>{name}</a>)}</nav>
    </div>
  </footer>
}

const storageKey = 'ambady.enquiry.v1'
const options = new Set([...divisions.map(d => d.title), ...groups.flatMap(g => g.items.map(([name]) => name))])

export default function App() {
  const [panel, open] = useState<Panel | null>(null)
  const [list, setList] = useState<string[]>([])
  const book = () => open({ kind: 'enquiry' })
  useChoreography(!!panel)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
      if (Array.isArray(saved)) setList([...new Set(saved.filter(item => options.has(item)))])
    } catch { /* Private browsing may block storage. */ }
  }, [])
  function toggle(name: string) {
    const next = list.includes(name) ? list.filter(item => item !== name) : [...list, name]
    setList(next)
    try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* Keep the in-memory selection. */ }
  }
  const selection = { list, toggle }
  return <div id="top">
    <a className="skip" href="#services">Skip to services</a>
    <header className="site-head gutter flex items-center justify-between">
      <div className="reading-progress" aria-hidden="true" />
      <div className="head-brand flex items-center">
        <Brand />
        <span className="head-divider" aria-hidden="true" />
        <a className="search-button" href="#index" aria-label="Search services" title="Browse services">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
        </a>
      </div>
      <nav className="desktop-nav flex items-center" aria-label="Main">
        {links.map(([label, id]) => <a href={'#' + id} key={id}>{label}</a>)}
        <a href="#reviews">Reviews</a>
        <button className="nav-enquiry" onClick={book}>Enquiry List <span aria-live="polite">[{list.length}]</span></button>
        <button className="nav-book" onClick={book}>Book Bay <Arrow direction="out" /></button>
      </nav>
      <button className="menu" aria-label="Open menu" onClick={() => open({ kind: 'menu' })}><span/><span/></button>
    </header>
    <main>
      <Hero />
      <Divisions open={open} />
      <section className="workshop gutter" id="workshop" aria-labelledby="about-title">
        <figure className="frame">
          <svg className="legacy-logo" viewBox="145 502 1004 174" role="img" aria-label="Ambady Motors — Two Wheeler Garage">
            <image href="/ambady-motors.png" width="1254" height="1254" />
          </svg>
          <figcaption>
            <span className="experience">25<span className="accent">+</span></span>
            <span className="mono">Years of workshop<br />experience</span>
          </figcaption>
        </figure>
        <div className="about-copy" data-rise>
          <span className="eyebrow">Ambady Motors — Alappuzha</span>
          <h2 id="about-title">My Father’s Legacy<span className="accent">.</span></h2>
          <p className="about-lead">My father founded Ambady Motors here in Thiruvampady. Today, I’m proud to carry his work into the next generation.</p>
          <p className="about-body">What makes me proudest of my father is the trust he earned. Every time a rider comes back and puts a set of keys in my hand, I’m reminded of what he built here.</p>
          <p className="about-body">Since he passed away, I’ve made it my responsibility to keep earning that trust. We listen to each rider, show them what we find and tell them honestly what needs fixing and what can wait.</p>
          <p className="about-closing">Dad, I’m proud of what you built. I’m even prouder to call you my father<span className="accent">.</span></p>
        </div>
      </section>
      <ServiceIndex selection={selection} />
      <section className="process gutter grid md:grid-cols-3" aria-label="Our service process">
        {processSteps.map(([title, description], i) => <article key={title} data-rise>
          <div className="blueprint"><span className="mono">FIG. {number(i + 1)}</span><Drawing index={[3,0,1][i]} /></div>
          <h2>{title}</h2><p>{description}</p>
        </article>)}
      </section>
      <Visit />
    </main>
    <Footer book={book} />
    <Drawer panel={panel} open={open} selection={selection} />
  </div>
}
