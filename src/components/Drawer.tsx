import { useEffect, useRef, useState, type FormEvent } from 'react'
import { phone, type Panel } from '../lib/workshop'
import { Add, Arrow, Photo, type Selection } from './Elements'

export const links = [['Services','services'], ['Diagnostics','diagnostics'], ['About','workshop']]

type Props = { panel: Panel | null; open: (panel: Panel | null) => void; selection: Selection }

function Enquiry({ selection, close }: { selection: Selection; close: () => void }) {
  const [model, setModel] = useState('')
  const [date, setDate] = useState('')
  const [notes, setNotes] = useState('')
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())
  const sunday = date && new Date(date + 'T00:00Z').getUTCDay() === 0
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sunday) return
    const message = [
      'Hello Ambady Motors, I’d like to book a service bay.',
      'Bike model: ' + model.trim(),
      'Services: ' + (selection.list.join(', ') || 'General assessment'),
      'Preferred date: ' + (date || 'Next available slot'),
      notes.trim() && 'Notes: ' + notes.trim(),
      'Please confirm availability.',
    ].filter(Boolean).join('\n')
    window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }
  return <form onSubmit={submit}>
    <h2 id="panel-title">Your Service Enquiry</h2>
    {selection.list.length ?
      <ul>{selection.list.map(name => <li key={name} className="flex justify-between items-center gap-3">
        {name}<button type="button" className="remove" onClick={() => selection.toggle(name)} aria-label={'Remove ' + name}>×</button>
      </li>)}</ul>
      : <p>Your list is empty. Book a general assessment or pick a service below.</p>}
    <a href="#index" onClick={close} className="text-link">Browse Service Index <Arrow /></a>
    <label>Bike Model<input required pattern=".*\S.*" maxLength={100} placeholder="e.g. Royal Enfield Classic 350" value={model} onChange={e => setModel(e.target.value)} /></label>
    <label>Preferred Date <small>Optional</small><input type="date" min={today} value={date} onChange={e => setDate(e.target.value)} /></label>
    {sunday && <p className="error" role="alert">The bay is closed on Sundays. Choose Monday to Saturday.</p>}
    <label>Notes <small>Optional</small><textarea rows={3} maxLength={700} placeholder="Symptoms, mileage or questions" value={notes} onChange={e => setNotes(e.target.value)} /></label>
    <button className="pill w-full justify-between" disabled={!!sunday}>Send via WhatsApp <Arrow direction="out" /></button>
    <p className="fine">Review and send your message in WhatsApp. The workshop will confirm your slot.</p>
  </form>
}

export function Drawer({ panel, open, selection }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const close = () => open(null)
  const book = () => open({ kind: 'enquiry' })
  useEffect(() => {
    const dialog = ref.current!
    if (!panel) { dialog.close(); return }
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    dialog.querySelector('button')?.focus({ preventScroll: true })
  }, [panel])
  const division = panel && 'division' in panel ? panel.division : null
  return <dialog ref={ref} aria-labelledby="panel-title" data-lenis-prevent onCancel={close}
    onClick={event => { if (event.target === ref.current) close() }}>
    <div className="drawer">
      <div className="drawer-head flex items-center justify-between">
        <span className="eyebrow">{panel?.kind === 'checklist' ? 'Service Checklist' : 'Ambady Motors™'}</span>
        <button className="circle" aria-label="Close drawer" onClick={close}>×</button>
      </div>
      {panel?.kind === 'menu' && <nav>
        <h2 className="sr-only" id="panel-title">Navigation</h2>
        {[...links, ['Service Index','index'], ['Find Us','location'], ['Reviews','reviews'], ['FAQ','faq'], ['Contact','contact']].map(([name, id]) => <a href={'#' + id} key={id} onClick={close}>{name}<Arrow direction="out" /></a>)}
        <button className="pill" onClick={book}>Book Bay <Arrow direction="out" /></button>
      </nav>}
      {panel?.kind === 'enquiry' && <Enquiry selection={selection} close={close} />}
      {division && <>
        <h2 id="panel-title">{division.title}</h2>
        {panel?.kind === 'division' && <>
          <div className="drawer-photo"><Photo name={division.photo} alt={division.alt} /></div>
          <p>{division.detail}</p>
          <button className="text-link" onClick={() => open({ kind: 'checklist', division })}>View Service Checklist <Arrow /></button>
        </>}
        {panel?.kind === 'checklist' && <>
          <p>Ambady Motors · Thiruvampady, Alappuzha</p>
          <ul>{division.checks.map(check => <li key={check} className="check">{check}</li>)}</ul>
          <button className="text-link" onClick={() => window.print()}>Print / Save PDF <Arrow direction="out" /></button>
        </>}
      </>}
      {division && <div className="drawer-actions">
        <Add name={division.title} selection={selection} />
        <button className="pill" onClick={book}>Your Enquiry [{selection.list.length}] <Arrow /></button>
      </div>}
    </div>
  </dialog>
}
