import { useRef, useState, type KeyboardEvent } from 'react';
import { BAYS } from '../lib/data.ts';

/**
 * "Bikes we service": a gear selector. Each gear is a tab (1ST to 4TH); the matching
 * category fills the panel beside it. Every panel stays in the markup so the
 * pre-rendered HTML carries all the bike categories for search engines.
 */
export default function BikesGearbox() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = BAYS.length - 1;
    let next = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = i === last ? 0 : i + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = i === 0 ? last : i - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === -1) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="bikes" className="gearbox tone-light" aria-labelledby="bikes-title">
      <div className="gearbox-inner">
        <header className="gearbox-head">
          <p className="eyebrow">
            <span className="tick" />
            Four gears, one workshop
          </p>
          <h2 id="bikes-title" className="section-title">
            Bikes we
            <br />
            service.
          </h2>
          <p className="gearbox-lede">
            Every make. Every model. One workshop.
          </p>
        </header>

        <div className="gearbox-body">
          <div className="gearbox-shift" role="tablist" aria-label="Bike categories" aria-orientation="vertical">
            {BAYS.map((b, i) => (
              <button
                key={b.gear}
                ref={el => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`gear-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`gear-panel-${i}`}
                tabIndex={i === active ? 0 : -1}
                className="gear-tab"
                onClick={() => setActive(i)}
                onKeyDown={e => onKey(e, i)}
              >
                <span className="gear-num">{b.gear}</span>
                <span className="gear-name">{b.title}</span>
              </button>
            ))}
          </div>

          <div className="gear-stage">
            {BAYS.map((b, i) => (
              <article
                key={b.gear}
                role="tabpanel"
                id={`gear-panel-${i}`}
                aria-labelledby={`gear-tab-${i}`}
                hidden={i !== active}
                className="gear-panel"
              >
                <div className="gear-photo">
                  <img className="photo" src={b.img} alt={b.alt} width={b.w} height={b.h} loading={i === 0 ? 'eager' : 'lazy'} />
                </div>
                <div className="gear-info">
                  <p className="mono-cap">
                    Gear {b.gear} / 0{i + 1}
                  </p>
                  <h3 className="gear-title">{b.title}</h3>
                  <p className="gear-body">{b.body}</p>
                  <ul className="gear-models" aria-label={`${b.title} we service`}>
                    {b.models.map(m => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        <p className="gearbox-note">Compatibility and parts confirmed when you book.</p>
      </div>
    </section>
  );
}
