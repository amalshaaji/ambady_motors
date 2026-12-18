import { useRef, type ElementType } from 'react';
import { gsap, SplitText, useGSAP, introReady, MOTION_OK, THROTTLE } from '../../lib/motion.ts';

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** "intro" waits for the preloader; "scroll" plays when the text enters the viewport. */
  trigger?: 'intro' | 'scroll';
  by?: 'chars' | 'words';
  stagger?: number;
  delay?: number;
};

/**
 * React Bits-style BlurText / masked line reveal. Each character (or word) rises out of a mask.
 * The text is plain in the pre-rendered HTML and only hidden while JavaScript is about to animate it.
 */
export default function SplitReveal({ text, as: Tag = 'span', className = '', trigger = 'scroll', by = 'chars', stagger = 0.03, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let split: SplitText | undefined;
        let tween: gsap.core.Tween | undefined;
        let cancelled = false;
        const run = () => {
          if (cancelled) return;
          split = SplitText.create(el, { type: by === 'chars' ? 'words,chars' : 'words', mask: by, aria: 'auto' });
          el.classList.add('is-split');
          tween = gsap.from(by === 'chars' ? split.chars : split.words, {
            yPercent: 110,
            opacity: 0,
            duration: 1.1,
            ease: THROTTLE,
            stagger,
            delay,
            scrollTrigger: trigger === 'scroll' ? { trigger: el, start: 'top 88%', once: true } : undefined
          });
        };
        if (trigger === 'intro') introReady.then(() => document.fonts.ready).then(run);
        else document.fonts.ready.then(run);
        return () => {
          cancelled = true;
          tween?.scrollTrigger?.kill();
          tween?.kill();
          split?.revert();
          el.classList.remove('is-split');
        };
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [text] }
  );

  return (
    <Tag ref={ref} className={`split-reveal ${className}`} data-split>
      {text}
    </Tag>
  );
}
