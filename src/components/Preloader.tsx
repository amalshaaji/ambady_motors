import { useRef } from 'react';
import { gsap, useGSAP, openIntro } from '../lib/motion.ts';

/**
 * Loading screen: a black screen with a thin white progress bar that fills,
 * then the screen splits open vertically to reveal the hero.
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
        .set(q('[data-bar]'), { scaleX: 0, transformOrigin: '0% 50%' })
        .fromTo(q('[data-track]'), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'throttle' })
        .to(q('[data-bar]'), { scaleX: 1, duration: 1.6, ease: 'power3.inOut' }, 0.2)
        .to(q('[data-track]'), { opacity: 0, duration: 0.3, ease: 'power2.in' }, '+=0.15')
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
      <div data-track className="preloader-track">
        <div data-bar className="preloader-bar" />
      </div>
    </div>
  );
}
