import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Page-wide GSAP choreography. Everything is skipped for visitors who prefer reduced motion,
// and content is fully visible in the pre-rendered HTML before any of this runs.
export default function useSiteMotion(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(scope);

        // Reading progress bar.
        gsap.to(q('.scroll-progress'), {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: 0.3 }
        });

        // Hero intro: photo settles, speed stripes sweep in, copy rises.
        const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
        intro
          .fromTo(q('.hero-media img'), { scale: 1.25, filter: 'grayscale(1) brightness(0.3)' }, { scale: 1.08, filter: 'grayscale(1) brightness(0.55)', duration: 2.2 }, 0)
          .fromTo(q('.hero-speed span'), { xPercent: -120 }, { xPercent: 0, duration: 1.4, stagger: 0.12 }, 0.2)
          .fromTo(q('[data-hero]'), { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08 }, 0.55)
          .fromTo(q('.site-header'), { yPercent: -100 }, { yPercent: 0, duration: 1 }, 0.3);

        // Hero parallax while scrolling away.
        gsap.to(q('.hero-media img'), {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: q('.hero')[0], start: 'top top', end: 'bottom top', scrub: true }
        });
        gsap.to(q('.hero-inner'), {
          yPercent: -18,
          autoAlpha: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: q('.hero')[0], start: 'top top', end: 'bottom top', scrub: true }
        });

        // Ticker: endless loop that leans and speeds up with scroll velocity.
        const track = q('.ticker-track')[0];
        if (track) {
          const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 38, repeat: -1 });
          const skew = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3' });
          ScrollTrigger.create({
            trigger: track,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: self => {
              const v = gsap.utils.clamp(-12, 12, self.getVelocity() / -250);
              skew(v);
              gsap.to(loop, { timeScale: 1 + Math.abs(v) / 3, duration: 0.3, overwrite: true });
              gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.3 });
            }
          });
        }

        // Generic reveals.
        gsap.set(q('[data-reveal]'), { opacity: 0, y: 36 });
        ScrollTrigger.batch(q('[data-reveal]'), {
          start: 'top 88%',
          once: true,
          onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true })
        });

        // Count-up stats.
        q('[data-count]').forEach(el => {
          const end = Number(el.dataset.count);
          const counter = { v: 0 };
          el.textContent = '0';
          gsap.to(counter, {
            v: end,
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(counter.v));
            }
          });
        });

        // About statement: words light up as you read.
        const statement = q('[data-scrub]')[0];
        if (statement) {
          const split = SplitText.create(statement, { type: 'words', wordsClass: 'scrub-word' });
          gsap.fromTo(
            split.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: 'none',
              scrollTrigger: { trigger: statement, start: 'top 80%', end: 'bottom 45%', scrub: 0.4 }
            }
          );
        }

        // Service cards deal in.
        gsap.from(q('[data-card]'), {
          opacity: 0,
          y: 70,
          rotateX: -12,
          transformOrigin: '50% 100%',
          duration: 1.1,
          ease: 'expo.out',
          stagger: { each: 0.08, grid: 'auto', from: 'start' },
          scrollTrigger: { trigger: q('.service-grid')[0], start: 'top 82%', once: true }
        });

        // Standards rows: red rule draws across, then the row lifts.
        q('[data-standard]').forEach(row => {
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: 'top 88%', once: true } })
            .fromTo(row, { '--rule': 0 }, { '--rule': 1, duration: 0.9, ease: 'expo.inOut' })
            .from(row.children, { opacity: 0, y: 18, duration: 0.7, stagger: 0.06, ease: 'expo.out' }, 0.3);
        });

        // Standards photo parallax.
        gsap.fromTo(
          q('.standards-media img'),
          { yPercent: -8, scale: 1.15 },
          { yPercent: 8, scale: 1.15, ease: 'none', scrollTrigger: { trigger: q('.standards')[0], start: 'top bottom', end: 'bottom top', scrub: true } }
        );

        // Footer wordmark slides up.
        gsap.from(q('.footer-word'), {
          yPercent: 60,
          autoAlpha: 0,
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: { trigger: q('.footer')[0], start: 'top 85%', once: true }
        });
      });

      // Refresh positions once fonts and images settle.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
      return () => mm.revert();
    },
    { scope }
  );
}
