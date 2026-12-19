import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Arrow, Drawing } from './Elements'

// Rays are grouped by depth, alternating wide and steep paths to keep
// the photos distributed around the headline throughout the loop.
const rays: [number, number, string | number][] = [
  [-46,-18,'rim'], [12,49,'chain'], [44,-28,'bronze'], [-30,42,'workshop'],
  [34,15,'superbike'], [-12,-36,'chrome'], [-37,9,2], [25,-33,'sport'],
  [-24,-16,'bench'], [5,-27,1], [-10,28,'build'], [19,25,'enfield'],
  [22,-10,'garage'], [-20,16,'roadster'], [21,6,'bay'], [-17,-23,'classic'],
  [-4,-17,'sensors'], [8,16,'injection'], [-16,-6,0], [14,-15,'tools'],
  [13,10,'lighting'], [-13,5,'exhaust'], [5,-12,'engine'], [-6,11,'service'],
  [-9,-8,'touring'], [9,-4,'fins'], [-1,8,3], [7,7,'twin'],
]

const duration = 8000
const start = 6
const end = 64

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value))
  return t * t * (3 - 2 * t)
}

// Keep the same overall cycle so nearby photos don't bunch up over time.
// Each path bends slightly across its ray and eases at a different point.
function position(i: number, progress: number) {
  const [x, y] = rays[i]
  const seed = i * 2.4
  const angle = progress * Math.PI * 2
  const timing = progress + .021 * (Math.sin(angle + seed) - Math.sin(seed))
  const depth = start * (end / start) ** timing
  const ratio = depth / Math.max(Math.abs(x), Math.abs(y))
  const bend = .065 * Math.sin(angle + seed) * Math.sin(progress * Math.PI)
  const left = (x - y * bend) * ratio
  const top = (y + x * bend) * ratio
  const proximity = smooth((depth - 10) / 29)
  const scale = depth / 42 * (.88 + .19 * proximity)
  return {
    transform: 'translate3d(' + left + 'vw,' + top + 'svh,0) scale(' + scale + ')',
    opacity: smooth((depth - start) / 13) * (.56 + .44 * proximity) * smooth((end - depth) / 18),
  }
}

function phase(i: number) {
  const [x, y] = rays[i]
  return Math.log(Math.max(Math.abs(x), Math.abs(y)) / start) / Math.log(end / start)
}

// Sample once and let the browser interpolate between keyframes.
function floatTile(tile: Element, i: number) {
  const frames = Array.from({ length: 81 }, (_, step) => position(i, step / 80))
  return tile.animate(frames, { duration, iterations: Infinity, delay: -duration * phase(i) })
}

// Moving the inner artwork lets the tile's existing perspective scale
// amplify the pointer offset for close images and soften it for distant ones.
function pointerParallax(field: HTMLElement) {
  const hero = field.closest('section')!
  const media = gsap.matchMedia()
  let paused = false
  let freeze = () => {}
  media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const artwork = field.querySelectorAll('.tile > *')
    const options = { duration: .95, ease: 'power3.out' }
    const moveX = gsap.quickTo(artwork, 'x', options)
    const moveY = gsap.quickTo(artwork, 'y', options)
    const tiltX = gsap.quickTo(artwork, 'rotationX', { ...options, duration: 1.2 })
    const tiltY = gsap.quickTo(artwork, 'rotationY', { ...options, duration: 1.2 })
    freeze = () => { moveX.tween.pause(); moveY.tween.pause(); tiltX.tween.pause(); tiltY.tween.pause() }
    function move(event: PointerEvent) {
      if (paused || event.pointerType !== 'mouse') return
      const { left, top, width, height } = hero.getBoundingClientRect()
      moveX((.5 - (event.clientX - left) / width) * 36)
      const pointerX = (event.clientX - left) / width - .5
      const pointerY = (event.clientY - top) / height - .5
      moveY(pointerX * -5)
      tiltX(pointerY * -5)
      tiltY(pointerX * 7)
      moveY(pointerY * 24)
    }
    function center() {
      if (!paused) { moveX(0); moveY(0); tiltX(0); tiltY(0) }
    }
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', center)
    window.addEventListener('blur', center)
    return () => {
      freeze = () => {}
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', center)
      window.removeEventListener('blur', center)
    }
  })
  return {
    pause(value: boolean) { paused = value; if (paused) freeze() },
    destroy() { media.revert() },
  }
}

export function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const sound = useRef<HTMLAudioElement>(null)
  const [paused, setPaused] = useState(false)
  const [soundPlayed, setSoundPlayed] = useState(false)
  const playback = useRef<(paused: boolean) => void>(() => {})
  useEffect(() => {
    const field = stage.current!
    const pointer = pointerParallax(field)
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animations: Animation[] = []
    let visible = false
    let stopped = false
    function sync() {
      for (const animation of animations) {
        if (!visible || stopped || document.hidden) animation.pause()
        else animation.play()
      }
    }
    function configure() {
      animations.forEach(animation => animation.cancel())
      animations = preference.matches ? [] : Array.from(field.children, floatTile)
      sync()
    }
    playback.current = value => { stopped = value; pointer.pause(value); sync() }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(field)
    preference.addEventListener('change', configure)
    document.addEventListener('visibilitychange', sync)
    configure()
    return () => {
      pointer.destroy()
      observer.disconnect()
      preference.removeEventListener('change', configure)
      document.removeEventListener('visibilitychange', sync)
      animations.forEach(animation => animation.cancel())
    }
  }, [])
  useEffect(() => { playback.current(paused) }, [paused])
  useEffect(() => {
    const playOnce = () => {
      const audio = sound.current
      if (!audio || soundPlayed) return
      audio.currentTime = 0
      void audio.play().then(() => setSoundPlayed(true)).catch(() => {})
    }
    window.addEventListener('pointerdown', playOnce, { once: true })
    window.addEventListener('keydown', playOnce, { once: true })
    return () => {
      window.removeEventListener('pointerdown', playOnce)
      window.removeEventListener('keydown', playOnce)
    }
  }, [soundPlayed])

  return <section className="hero gutter" aria-label="Ambady Motors workshop">
    <audio ref={sound} src="/engine-start.wav" preload="auto" />
    <div className="flight-mask" aria-hidden="true">
      <div className="flight" ref={stage}>
        {rays.map(([,,asset], i) => <div key={i} className="tile" style={position(i, phase(i))}>
          {typeof asset === 'number' ? <Drawing index={asset} /> :
            <img src={'/photos/hero/' + asset + '.webp'} className={asset} alt="" width="320" height="400" />}
        </div>)}
      </div>
    </div>
    <h1>25 Years of Care. A Lifetime on Two Wheels<span className="accent">.</span></h1>
    <div className="hero-meta flex items-center justify-between">
      <span className="location flex items-center">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="8"/><path d="M12 0v7m0 10v7M0 12h7m10 0h7"/><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
        </svg>
        Engineered in Thiruvampady, Alappuzha
      </span>
      {!soundPlayed && <span className="sound-hint" aria-hidden="true">Tap anywhere to hear the start</span>}
      <button className="motion-switch circle" aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused(!paused)}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M4 1L15 8 4 15Z' : 'M3 2h3v12H3zm7 0h3v12h-3z'}/>
        </svg>
      </button>
      <a href="#services" className="scroll-cue flex items-center">Scroll to Explore <Arrow direction="down" /></a>
    </div>
  </section>
}
