import { useRef, useState, type RefObject } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../lib/motion.ts';
import { BIKE_TYPES, CHECKLIST, PHONE, SLOTS } from '../lib/data.ts';
import SplitReveal from './bits/SplitReveal.tsx';
import Magnet from './bits/Magnet.tsx';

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

/** Tactile WhatsApp estimator: springy pills that build a pre-filled wa.me message. */
export default function Estimator({ checked, onToggle, modelRef }: Props) {
  const root = useRef<HTMLElement>(null);
  const [type, setType] = useState(BIKE_TYPES[0]);
  const [slot, setSlot] = useState(SLOTS[0]);
  const [model, setModel] = useState('');
  const [notes, setNotes] = useState('');
  const [fallback, setFallback] = useState<string | null>(null);
  const message = buildMessage(type, model, checked, slot, notes);

  // Springy tap feedback on every pill.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current!;
        const down = (e: PointerEvent) => {
          const pill = (e.target as HTMLElement).closest('.pill');
          if (pill) gsap.to(pill, { scale: 0.96, duration: 0.12, ease: 'power2.out', overwrite: true });
        };
        const up = (e: PointerEvent) => {
          const pill = (e.target as HTMLElement).closest('.pill');
          if (pill) gsap.to(pill, { scale: 1, duration: 0.7, ease: 'elastic.out(1.1, 0.4)', overwrite: true });
        };
        el.addEventListener('pointerdown', down);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointerleave', up, true);
        return () => {
          el.removeEventListener('pointerdown', down);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointerleave', up, true);
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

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
    <section ref={root} id="book" className="section grid gap-12 lg:grid-cols-[0.9fr_1.1fr]" aria-labelledby="book-title">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">
          <span className="tick" aria-hidden="true" /> 04 / Service estimator
        </p>
        <h2 id="book-title" className="section-title">
          <SplitReveal text="Less downtime." by="words" className="block" />
          <SplitReveal text="More road time." by="words" className="block text-racing" delay={0.1} />
        </h2>
        <p className="mt-6 max-w-[44ch] text-lg text-zinc-400">Pick your bike, what it needs and when you can come in. We'll turn it into a WhatsApp message for the workshop, and they'll confirm the estimate and slot.</p>
        <ol className="mt-10 grid border-l-2 border-racing" data-stagger>
          {['Choose bike, service and slot', 'Send the details on WhatsApp', 'Confirm your estimate and visit'].map((s, i) => (
            <li key={s} className="flex items-baseline gap-4 py-3 pl-5 text-zinc-300">
              <b className="font-mono text-sm text-racing">0{i + 1}</b>
              {s}
            </li>
          ))}
        </ol>
      </div>

      <form className="estimator border border-steel bg-gunmetal p-6 sm:p-10" onSubmit={submit} data-stagger>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-3xl uppercase text-titanium">Build your request</h3>
          <span className="rounded-full border border-emerald-500/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-400">WhatsApp · No payment</span>
        </div>

        <fieldset className="mb-8">
          <legend className="field-label">01 / Bike type</legend>
          <div className="flex flex-wrap gap-2">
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
        <p id="model-hint" className="mb-8 mt-2 text-xs text-zinc-500">
          Make and model help the workshop check parts and compatibility.
        </p>

        <fieldset className="mb-8">
          <legend className="field-label">03 / Service checklist</legend>
          <div className="flex flex-wrap gap-2">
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

        <fieldset className="mb-8">
          <legend className="field-label">04 / Preferred slot</legend>
          <div className="flex flex-wrap gap-2">
            {SLOTS.map(s => (
              <label key={s} className="pill">
                <input type="radio" name="slot" value={s} checked={slot === s} onChange={() => setSlot(s)} />
                <span>{s}</span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-zinc-500">Monday to Saturday. The workshop confirms the exact time.</p>
        </fieldset>

        <label className="field-label" htmlFor="notes">
          05 / Anything else? <span className="text-zinc-500">(optional)</span>
        </label>
        <textarea id="notes" name="notes" className="field min-h-28" maxLength={1500} placeholder="e.g. Rattling when accelerating, hard to start in the morning." value={notes} onChange={e => setNotes(e.target.value)} />

        <details className="my-6 border border-dashed border-steel px-4 py-3">
          <summary className="cursor-pointer text-sm text-zinc-300">Preview your WhatsApp message</summary>
          <pre className="mt-3 whitespace-pre-wrap font-mono text-xs leading-relaxed text-zinc-400">{message}</pre>
        </details>

        <Magnet radius={40} className="block w-full [&>div]:w-full">
          <button type="submit" className="btn w-full">
            Send on WhatsApp <span aria-hidden="true">↗</span>
          </button>
        </Magnet>
        <p className="mt-4 text-xs text-zinc-500" aria-live="polite">
          {fallback ? (
            <a className="text-zinc-200 underline underline-offset-4" href={fallback} target="_blank" rel="noopener noreferrer">
              WhatsApp didn't open? Open your message here ↗
            </a>
          ) : (
            'No payment required. Timing and estimates are confirmed by the workshop.'
          )}
        </p>
      </form>
    </section>
  );
}
