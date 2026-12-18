import { useRef } from 'react';
import { gsap, useGSAP, openIntro } from '../lib/motion.ts';

// Tachometer arc: 240° sweep centred on (120,120), r = 96.
const R = 96;
const ARC = (2 * Math.PI * R * 240) / 360;
const polar = (deg: number, r = R) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [120 + r * Math.cos(a), 120 + r * Math.sin(a)];
};
const [sx, sy] = polar(-120);
const [ex, ey] = polar(120);
const ARC_PATH = `M${sx} ${sy} A${R} ${R} 0 1 1 ${ex} ${ey}`;
const TICKS = Array.from({ length: 13 }, (_, i) => -120 + i * 20);

/**
 * Ignition preloader: the needle sweeps like a cold-start rev, the counter runs 000% → 100%,
 * flashes racing, then the screen splits open vertically to reveal the hero.
 * Hidden by CSS for no-JS visitors, reduced motion and repeat visits in the same session.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      if (getComputedStyle(el).display === 'none') {
        openIntro();
        return;
      }
      document.documentElement.classList.add('is-loading');
      const q = gsap.utils.selector(el);
      const counter = q('[data-count]')[0] as HTMLElement;
      const state = { p: 0 };
      const finish = () => {
        try {
          sessionStorage.setItem('am-intro', '1');
        } catch {
          /* private mode */
        }
        document.documentElement.classList.remove('is-loading');
        el.style.display = 'none';
      };

      gsap
        .timeline({ onComplete: finish })
        .set(q('[data-arc]'), { strokeDasharray: ARC, strokeDashoffset: ARC })
        .set(q('[data-needle]'), { svgOrigin: '120 120', rotation: -120 })
        .fromTo(q('[data-gauge]'), { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'throttle' })
        .to(
          state,
          {
            p: 100,
            duration: 1.6,
            ease: 'power3.inOut',
            onUpdate: () => {
              counter.textContent = `${String(Math.round(state.p)).padStart(3, '0')}%`;
            }
          },
          0.2
        )
        .to(q('[data-arc]'), { strokeDashoffset: 0, duration: 1.6, ease: 'power3.inOut' }, 0.2)
        .to(q('[data-needle]'), { rotation: 120, duration: 1.6, ease: 'power3.inOut' }, 0.2)
        .to(q('[data-arc], [data-needle]'), { stroke: '#FF1F1F', duration: 0.12 }, '>-0.05')
        .to(counter, { color: '#FF1F1F', textShadow: '0 0 24px rgba(255,31,31,0.85)', duration: 0.12 }, '<')
        .to(q('[data-flash]'), { opacity: 0.18, duration: 0.08, yoyo: true, repeat: 1 }, '<')
        .to(q('[data-gauge]'), { opacity: 0, scale: 1.04, duration: 0.35, ease: 'power2.in' }, '+=0.15')
        .add(() => openIntro(), '-=0.05')
        .to(q('[data-top]'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'throttle' }, '<')
        .to(q('[data-bottom]'), { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.9, ease: 'throttle' }, '<');
    },
    { scope: root }
  );

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div data-top className="preloader-panel" style={{ clipPath: 'inset(0% 0% 50% 0%)' }} />
      <div data-bottom className="preloader-panel" style={{ clipPath: 'inset(50% 0% 0% 0%)' }} />
      <div data-flash className="preloader-flash" />
      <div data-gauge className="preloader-gauge">
        <svg viewBox="0 0 240 240" width="240" height="240">
          <path d={ARC_PATH} stroke="#27272A" strokeWidth="6" fill="none" strokeLinecap="round" />
          {TICKS.map((deg, i) => {
            const [x1, y1] = polar(deg, 80);
            const [x2, y2] = polar(deg, i > 9 ? 70 : 74);
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i > 9 ? '#EF4444' : '#52525B'} strokeWidth={i % 2 ? 1 : 2} />;
          })}
          <path data-arc d={ARC_PATH} stroke="#FAFAFA" strokeWidth="6" fill="none" strokeLinecap="round" />
          <line data-needle x1="120" y1="120" x2="120" y2="40" stroke="#FAFAFA" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="120" cy="120" r="7" fill="#09090B" stroke="#FAFAFA" strokeWidth="2" />
        </svg>
        <p className="preloader-count" data-count>
          000%
        </p>
        <p className="preloader-label">Ignition · RPM × 1000</p>
      </div>
    </div>
  );
}
