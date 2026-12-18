import { gsap, ScrollTrigger, useGSAP, MOTION_OK, THROTTLE } from './motion.ts';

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

      // Section titles lean into the scroll, like a bike leaning into a corner.
      const titles = gsap.utils.toArray<HTMLElement>('main .section-title');
      const lean = titles.map(t => gsap.quickTo(t, 'skewY', { duration: 0.5, ease: 'power3.out' }));

      // Kinetic bands: driven by scroll position, boosted by scroll velocity.
      const bands = gsap.utils.toArray<HTMLElement>('[data-band]').map(band => {
        const track = band.querySelector<HTMLElement>('.scroll-band-track')!;
        const dir = band.dataset.band === 'rev' ? 1 : -1;
        gsap.fromTo(
          track,
          { xPercent: dir < 0 ? 0 : -33.333 },
          { xPercent: dir < 0 ? -33.333 : 0, ease: 'none', scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: 0.4 } }
        );
        return gsap.quickTo(track, 'skewX', { duration: 0.4, ease: 'power3.out' });
      });

      const velocity = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: self => {
          const v = gsap.utils.clamp(-1, 1, self.getVelocity() / 3000);
          lean.forEach(fn => fn(v * -2.5));
          bands.forEach(fn => fn(v * -10));
        }
      });
      const settle = () => {
        lean.forEach(fn => fn(0));
        bands.forEach(fn => fn(0));
      };
      ScrollTrigger.addEventListener('scrollEnd', settle);

      return () => {
        velocity.kill();
        ScrollTrigger.removeEventListener('scrollEnd', settle);
        gsap.set(titles, { clearProps: 'transform' });
      };
    });
    return () => mm.revert();
  });
}
