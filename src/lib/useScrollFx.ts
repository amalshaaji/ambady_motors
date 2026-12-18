import { gsap, useGSAP, MOTION_OK, THROTTLE } from './motion.ts';

/**
 * Site-wide scroll choreography driven by data attributes, so every section
 * gets motion without each component re-implementing it.
 */
export function useScrollFx() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Eyebrow ticks extend like a gauge needle when their section arrives.
      gsap.utils.toArray<HTMLElement>('main section:not(.hero) .eyebrow, #reviews .eyebrow').forEach(el => {
        const tick = el.querySelector('.tick');
        gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
          .from(tick, { scaleX: 0, transformOrigin: 'left', duration: 0.9, ease: THROTTLE })
          .from(el, { x: -24, opacity: 0, duration: 1, ease: THROTTLE }, 0);
      });

      // Children of [data-stagger] rise in one after another.
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach(group => {
        gsap.from(group.children, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: THROTTLE,
          stagger: 0.07,
          scrollTrigger: { trigger: group, start: 'top 85%', once: true }
        });
      });

      // Panels open like a shutter as you scroll into them.
      gsap.utils.toArray<HTMLElement>('[data-wipe]').forEach(el => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(12% 8% 12% 8%)', scale: 0.96 },
          { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: 0.6 } }
        );
      });

      // Depth: elements drift at their own speed.
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el => {
        const amount = Number(el.dataset.parallax) || 10;
        gsap.fromTo(el, { yPercent: amount }, { yPercent: -amount, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });

    });
    return () => mm.revert();
  });
}
