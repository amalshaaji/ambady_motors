import { useState } from 'react';
import ClickSpark from './reactbits/ClickSpark.jsx';
import { PHONE, SERVICE_OPTIONS } from '../lib/data.js';

const CATEGORIES = ['Scooter', 'Commuter', 'Sports & Cruiser'];

function buildMessage({ category, model, service, complaints }) {
  const note = complaints.trim();
  return `Hello Ambady Motors! I'd like to enquire about a service.\n\nBike category: ${category}\nBike model: ${model.trim() || '(please enter your model)'}\nService: ${service}${note ? `\nOther complaints: ${note}` : ''}\n\nPlease confirm availability, an estimate and a suitable time to visit.`;
}

export default function Booking({ service, onServiceChange, modelRef }) {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [model, setModel] = useState('');
  const [complaints, setComplaints] = useState('');
  const [fallback, setFallback] = useState(null);
  const message = buildMessage({ category, model, service, complaints });

  const submit = event => {
    event.preventDefault();
    const input = modelRef.current;
    input.setCustomValidity(model.trim() ? '' : 'Enter your bike make and model.');
    if (!event.currentTarget.reportValidity()) return;
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setFallback(url);
  };

  return (
    <section id="booking" className="section booking" aria-labelledby="booking-title">
      <div className="booking-intro">
        <p className="eyebrow" data-reveal>
          <span className="stripes" aria-hidden="true" /> 02 / Let’s get you moving
        </p>
        <h2 id="booking-title" data-reveal>
          Less downtime.
          <br />
          <em>More road time.</em>
        </h2>
        <p className="lead" data-reveal>
          Tell us what you ride and what it needs. Send your request on WhatsApp and we’ll take it from there.
        </p>
        <ol className="booking-steps">
          {['Choose your bike & service', 'Share the details on WhatsApp', 'Confirm your estimate & visit'].map((step, i) => (
            <li key={step} data-reveal>
              <b>0{i + 1}</b>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <form className="booking-form" onSubmit={submit} noValidate={false} data-reveal>
        <div className="form-head">
          <h3>Your next service starts here</h3>
          <span className="form-chip">WhatsApp · No payment</span>
        </div>

        <fieldset>
          <legend>01 / Bike category</legend>
          <div className="pills">
            {CATEGORIES.map(c => (
              <label key={c}>
                <input type="radio" name="category" value={c} checked={category === c} onChange={() => setCategory(c)} />
                <span>{c}</span>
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
          autoComplete="off"
          aria-describedby="model-hint"
          placeholder="e.g. Honda Activa 6G"
          maxLength={100}
          required
          value={model}
          onChange={e => {
            e.target.setCustomValidity('');
            setModel(e.target.value);
          }}
        />
        <p id="model-hint" className="field-hint">
          Include the make and model so we can assess your request.
        </p>

        <fieldset>
          <legend>03 / What does your ride need?</legend>
          <div className="pills pills-wrap">
            {SERVICE_OPTIONS.map(option => (
              <label key={option}>
                <input type="radio" name="service" value={option} checked={service === option} onChange={() => onServiceChange(option)} />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="field-label" htmlFor="complaints">
          04 / Other complaints <span className="optional">(optional)</span>
        </label>
        <textarea
          id="complaints"
          name="complaints"
          rows={4}
          maxLength={1500}
          placeholder="e.g. A rattling sound when accelerating, trouble starting, or anything else we should check."
          aria-describedby="complaints-hint"
          value={complaints}
          onChange={e => setComplaints(e.target.value)}
        />
        <p id="complaints-hint" className="field-hint">
          Tell us what you’ve noticed and when it happens.
        </p>

        <details className="message-preview">
          <summary>Preview your booking message</summary>
          <pre>{message}</pre>
        </details>

        <ClickSpark sparkColor={['#ff2a2a', '#ffffff']} sparkCount={10} sparkRadius={34} style={{ width: 'auto', height: 'auto', display: 'block' }}>
          <button className="button button-block" type="submit">
            Continue on WhatsApp <span aria-hidden="true">↗</span>
          </button>
        </ClickSpark>
        <p className="fine" aria-live="polite">
          {fallback ? (
            <a href={fallback} target="_blank" rel="noopener noreferrer">
              WhatsApp didn’t open? Open your booking message here ↗
            </a>
          ) : (
            'No payment required. Timing and estimates confirmed by the workshop.'
          )}
        </p>
      </form>
    </section>
  );
}
