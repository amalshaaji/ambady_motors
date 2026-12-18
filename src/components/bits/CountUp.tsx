import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/motion.ts';

type Props = { to: number; className?: string; duration?: number };

/** React Bits-style CountUp driven by GSAP with snap rounding. Renders the final value without JavaScript. */
export default function CountUp({ to, className = '', duration = 2 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = ref.current!;
        const state = { v: 0 };
        el.textContent = '0';
        const tween = gsap.to(state, {
          v: to,
          duration,
          ease: 'power3.out',
          snap: { v: 1 },
          onUpdate: () => {
            el.textContent = String(state.v);
          },
          scrollTrigger: { trigger: el, start: 'top 90%', once: true }
        });
        return () => {
          tween.kill();
          el.textContent = String(to);
        };
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {to}
    </span>
  );
}
