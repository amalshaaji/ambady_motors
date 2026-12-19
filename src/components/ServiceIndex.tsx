import { useRef, useState, useEffect } from 'react'
import { groups, number } from '../lib/workshop'
import { Add, Arrow, type Selection } from './Elements'

function Strip({ group, selection }: { group: typeof groups[number]; selection: Selection }) {
  const track = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  useEffect(() => {
    const el = track.current!
    function measure() {
      setEdges({ start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    el.addEventListener('scroll', measure)
    return () => { observer.disconnect(); el.removeEventListener('scroll', measure) }
  }, [])
  function advance(direction: number) {
    const el = track.current!
    const card = el.children[0].getBoundingClientRect().width
    el.scrollBy({ left: direction * card * Math.max(1, Math.round(el.clientWidth / card)),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <div className="strip">
    <ul ref={track} data-lenis-prevent-horizontal tabIndex={0} aria-label={group.title + ' services'}>
      {group.items.map(([name, duration]) => <li key={name}>
        <h4>{name}</h4>
        <p className="mono">{duration}</p>
        <Add name={name} selection={selection} short />
      </li>)}
    </ul>
    <div className="flex items-center justify-between gap-4">
      <p>Turnaround times vary by model and parts availability.</p>
      <div className="flex gap-2">
        <button className="circle" aria-label="Previous services" disabled={edges.start} onClick={() => advance(-1)}><Arrow direction="left" /></button>
        <button className="circle" aria-label="More services" disabled={edges.end} onClick={() => advance(1)}><Arrow /></button>
      </div>
    </div>
  </div>
}

export function ServiceIndex({ selection }: { selection: Selection }) {
  const [expanded, setExpanded] = useState<number | null>(null)
  return <section id="index" className="directory gutter">
    <h2 className="eyebrow">Service Index</h2>
    {groups.map((group, i) => <div className="category" key={group.title}>
      <h3><button aria-expanded={expanded === i} aria-controls={'strip-' + i}
        onClick={() => setExpanded(expanded === i ? null : i)}>
        <span>{group.title} <sup className="mono">({number(group.items.length)})</sup></span>
        <span className="preview">{group.items[0][0]} · {group.items[1][0]}</span>
        <span className="plus" aria-hidden="true" />
      </button></h3>
      <div id={'strip-' + i} className="strip-panel" inert={expanded !== i}>
        <div><Strip group={group} selection={selection} /></div>
      </div>
    </div>)}
  </section>
}
