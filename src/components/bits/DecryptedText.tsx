import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#%&*+-';

type Props = { text: string; active: boolean; className?: string; speed?: number };

/** React Bits-style DecryptedText: scrambles, then resolves left to right while `active` flips on. */
export default function DecryptedText({ text, active, className = '', speed = 28 }: Props) {
  const [shown, setShown] = useState(text);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(text);
      return undefined;
    }
    let frame = 0;
    const total = text.length * 2;
    timer.current = window.setInterval(() => {
      frame += 1;
      const resolved = Math.floor(frame / 2);
      setShown(
        text
          .split('')
          .map((ch, i) => (i < resolved || ch === ' ' || ch === '/' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join('')
      );
      if (frame >= total) {
        window.clearInterval(timer.current);
        setShown(text);
      }
    }, speed);
    return () => window.clearInterval(timer.current);
  }, [active, text, speed]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
