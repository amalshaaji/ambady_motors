import { useRef, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';

type Props = HTMLAttributes<HTMLDivElement> & { children: ReactNode; glow?: string };

/**
 * React Bits-style SpotlightCard. Tracks the pointer into --mouse-x / --mouse-y and projects a warm
 * radial glow across the surface and the hairline border (see .spotlight in styles.css).
 */
export default function SpotlightCard({ children, className = '', glow = 'rgba(245, 158, 11, 0.15)', style, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - r.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onPointerMove={onMove} className={`spotlight ${className}`} style={{ '--glow': glow, ...style } as React.CSSProperties} {...rest}>
      {children}
    </div>
  );
}
