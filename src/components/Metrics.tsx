import { METRICS } from '../lib/data.ts';
import CountUp from './bits/CountUp.tsx';

const BRANDS = ['Honda', 'Hero', 'Bajaj', 'TVS', 'Yamaha', 'Suzuki', 'KTM', 'Ola'];

/** Dark chapter with three counted facts and a brand wall. */
export default function Metrics() {
  return (
    <section className="sec tone-dark" aria-labelledby="numbers-title">
      <div className="wrap">
        <div className="sec-head sec-head--row" data-reveal>
          <h2 id="numbers-title" className="section-title">
            Every brand
            <br />
            <em>on the road.</em>
          </h2>
          <p className="label">Scooters to sports bikes. If it runs on two wheels in Alappuzha, it comes through our gate.</p>
        </div>

        <div className="stat-grid" data-stagger>
          {METRICS.map(m => (
            <div key={m.label} className="stat">
              <p className="label">{m.label}</p>
              <p className="stat__value">
                <CountUp to={m.value} />
                {m.suffix && <span className="accent">{m.suffix}</span>}
                {m.unit && <span className="stat__unit">{m.unit}</span>}
              </p>
            </div>
          ))}
        </div>

        <ul className="brand-wall" aria-label="Brands we service">
          {BRANDS.map(b => (
            <li key={b} className="brand-tile">
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
