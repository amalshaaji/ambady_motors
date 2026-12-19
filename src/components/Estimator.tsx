import { useState, type RefObject } from 'react';
import { BIKE_TYPES, CHECKLIST, PHONE, SLOTS } from '../lib/data.ts';

type Props = {
  checked: string[];
  onToggle: (item: string) => void;
  modelRef: RefObject<HTMLInputElement | null>;
};

function buildMessage(type: string, model: string, checked: string[], slot: string, notes: string) {
  const lines = [
    "Hello Ambady Motors! I'd like an estimate for my bike.",
    '',
    `Bike type: ${type}`,
    `Bike model: ${model.trim() || '(please enter your model)'}`,
    `Service needed: ${checked.length ? checked.join(', ') : '(not sure yet)'}`,
    `Preferred slot: ${slot}`
  ];
  if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);
  lines.push('', 'Please confirm availability, an estimate and a suitable time to visit.');
  return lines.join('\n');
}

/** Estimator: pick the bike, the work and a slot, then send it to the workshop on WhatsApp. */
export default function Estimator({ checked, onToggle, modelRef }: Props) {
  const [type, setType] = useState(BIKE_TYPES[0]);
  const [slot, setSlot] = useState(SLOTS[0]);
  const [model, setModel] = useState('');
  const [notes, setNotes] = useState('');
  const [fallback, setFallback] = useState<string | null>(null);
  const message = buildMessage(type, model, checked, slot, notes);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = modelRef.current!;
    input.setCustomValidity(model.trim() ? '' : 'Enter your bike make and model.');
    if (!e.currentTarget.reportValidity()) return;
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setFallback(url);
  };

  return (
    <section id="book" className="sec tone-light" aria-labelledby="book-title">
      <div className="wrap est">
        <div className="est__aside" data-reveal>
          <p className="eyebrow">Estimate</p>
          <h2 id="book-title" className="section-title">
            Less downtime. <em>More road time.</em>
          </h2>
          <p className="lede">Pick your bike, what it needs and when you can come in. We turn it into a WhatsApp message for the workshop, and they confirm the estimate and the slot.</p>
          <ol className="est-steps" data-stagger>
            {['Choose bike, service and slot', 'Send the details on WhatsApp', 'Confirm your estimate and visit'].map((s, i) => (
              <li key={s}>
                <b>0{i + 1}</b>
                {s}
              </li>
            ))}
          </ol>
        </div>

        <form className="est__panel" onSubmit={submit} data-reveal>
          <div className="est__head">
            <h3>Build your request</h3>
            <span className="est__badge">WhatsApp · No payment</span>
          </div>

          <fieldset className="est__group">
            <legend className="field-label">01 / Bike type</legend>
            <div className="pills">
              {BIKE_TYPES.map(t => (
                <label key={t} className="pill">
                  <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field-label" htmlFor="model">
            02 / Bike model
          </label>
          <input
            ref={modelRef}
            id="model"
            name="model"
            className="field"
            autoComplete="off"
            placeholder="e.g. Honda Activa 6G"
            maxLength={100}
            required
            aria-describedby="model-hint"
            value={model}
            onChange={e => {
              e.target.setCustomValidity('');
              setModel(e.target.value);
            }}
          />
          <p id="model-hint" className="est__hint">
            Make and model help the workshop check parts and compatibility.
          </p>

          <fieldset className="est__group">
            <legend className="field-label">03 / Service checklist</legend>
            <div className="pills">
              {CHECKLIST.map(c => (
                <label key={c} className="pill">
                  <input type="checkbox" name="service" value={c} checked={checked.includes(c)} onChange={() => onToggle(c)} />
                  <span>
                    <i aria-hidden="true" />
                    {c}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="est__group">
            <legend className="field-label">04 / Preferred slot</legend>
            <div className="pills">
              {SLOTS.map(s => (
                <label key={s} className="pill">
                  <input type="radio" name="slot" value={s} checked={slot === s} onChange={() => setSlot(s)} />
                  <span>{s}</span>
                </label>
              ))}
            </div>
            <p className="est__hint">Monday to Saturday. The workshop confirms the exact time.</p>
          </fieldset>

          <label className="field-label" htmlFor="notes">
            05 / Anything else? <span>(optional)</span>
          </label>
          <textarea id="notes" name="notes" className="field" maxLength={1500} placeholder="e.g. Rattling when accelerating, hard to start in the morning." value={notes} onChange={e => setNotes(e.target.value)} />

          <details className="est-preview" style={{ marginTop: 24 }}>
            <summary>Preview your WhatsApp message</summary>
            <pre>{message}</pre>
          </details>

          <button type="submit" className="btn btn--block">
            Send on WhatsApp <span aria-hidden="true">↗</span>
          </button>
          <p className="est-note" aria-live="polite">
            {fallback ? (
              <a href={fallback} target="_blank" rel="noopener noreferrer">
                WhatsApp didn't open? Open your message here ↗
              </a>
            ) : (
              'No payment required. Timing and estimates are confirmed by the workshop.'
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
