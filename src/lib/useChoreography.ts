import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export function useChoreography(locked: boolean) {
  const smooth = useRef<Lenis | null>(null)
  const isLocked = useRef(locked)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const lenis = new Lenis({ lerp: 0.12, anchors: true })
        smooth.current = lenis
        if (isLocked.current) lenis.stop()
        const frame = (time: number) => lenis.raf(time * 1000)
        gsap.ticker.lagSmoothing(0)
        gsap.ticker.add(frame)
        lenis.on('scroll', ScrollTrigger.update)

        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .from('.hero h1', { opacity: 0, y: 14, duration: .42 })
          .from('.hero-meta > *', { opacity: 0, y: 8, stagger: .04, duration: .32 }, .12)
        gsap.from('.tile', { opacity: 0, scale: .78, duration: .42, stagger: { amount: .34, from: 'random' }, ease: 'power2.out' })
        // Keep the headline and controls independent of the photo transition.
        gsap.timeline({
          scrollTrigger: { trigger: '.hero', start: 0, end: 'bottom 35%', scrub: true },
        })
          .to('.flight', { scale: 1.32, duration: 1, ease: 'power1.inOut' }, 0)
          .to('.flight', { opacity: 0, duration: .88, ease: 'sine.inOut' }, .12)
        gsap.fromTo('.reading-progress', { scaleX: 0 }, {
          scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true },
        })
        document.querySelectorAll('.division-head').forEach(trigger => {
          gsap.timeline({ scrollTrigger: { trigger, start: 'top 90%' } })
            .from(trigger.children, { opacity: 0, y: 18, duration: .38, stagger: .045, ease: 'power2.out' })
            .fromTo(trigger, { '--rule': 0 }, { '--rule': 1, duration: .85, ease: 'power3.inOut' }, 0)
        })
        document.querySelectorAll('.process .drawing, footer .drawing').forEach(trigger => {
          const lines = trigger.querySelectorAll<SVGGeometryElement>('svg > path:not([stroke-dasharray]), svg > g:not([stroke-dasharray]) > path')
          const length = (i: number) => lines[i].getTotalLength() + 1
          gsap.fromTo(lines, { strokeDasharray: length, strokeDashoffset: length }, {
            strokeDashoffset: 0, duration: 1.2, stagger: { amount: .28 }, ease: 'power2.inOut',
            clearProps: 'strokeDasharray,strokeDashoffset',
            scrollTrigger: { trigger, start: 'top 90%' },
          })
        })
        gsap.from('.category h3', { opacity: 0, y: 22, duration: .42, stagger: .045, ease: 'power2.out',
          scrollTrigger: { trigger: '.directory', start: 'top 88%' } })
        document.querySelectorAll<HTMLElement>('[data-parallax]').forEach(trigger => {
          gsap.fromTo(trigger.querySelector('.photo'), { scale: 1.15, yPercent: -5 }, {
            scale: 1.04, yPercent: 2, ease: 'none',
            scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
        document.querySelectorAll('[data-rise]').forEach(trigger => {
          gsap.from(trigger, { opacity: 0, y: 18, duration: .48, ease: 'power2.out',
            scrollTrigger: { trigger, start: 'top 94%' } })
        })
        let refresh = 0
        const observer = new ResizeObserver(() => {
          clearTimeout(refresh)
          refresh = window.setTimeout(() => ScrollTrigger.refresh(), 90)
        })
        observer.observe(document.querySelector('main')!)
        return () => {
          observer.disconnect()
          clearTimeout(refresh)
          gsap.ticker.remove(frame)
          lenis.destroy()
          smooth.current = null
        }
      })
    })
    return () => { media.revert(); context.revert() }
  }, [])
  useEffect(() => {
    isLocked.current = locked
    if (locked) smooth.current?.stop()
    else smooth.current?.start()
  }, [locked])
}
