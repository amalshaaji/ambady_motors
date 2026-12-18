type Props = { className?: string; drawClass?: string; detail?: boolean };

// A wireframe motorcycle in an 800 × 480 box, drawn as plain strokes so GSAP can trace it.
export default function BikeSchematic({ className = '', drawClass = '', detail = true }: Props) {
  const d = drawClass;
  return (
    <svg className={className} viewBox="0 0 800 480" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* wheels */}
      <circle className={d} cx="190" cy="340" r="108" />
      <circle className={d} cx="190" cy="340" r="88" opacity="0.5" />
      <circle className={d} cx="610" cy="340" r="108" />
      <circle className={d} cx="610" cy="340" r="88" opacity="0.5" />
      {/* brake discs */}
      <circle className={d} cx="610" cy="340" r="46" />
      <circle className={d} cx="190" cy="340" r="38" />
      {/* hubs */}
      <circle className={d} cx="190" cy="340" r="9" />
      <circle className={d} cx="610" cy="340" r="9" />
      {/* swingarm + chain */}
      <path className={d} d="M190 340 L372 330" />
      <path className={d} d="M190 312 L372 318 M190 368 L372 344" opacity="0.7" />
      <circle className={d} cx="372" cy="331" r="14" />
      {/* frame */}
      <path className={d} d="M372 330 L330 210 L520 168 L548 130 M330 210 L300 250 L372 330 M520 168 L460 300 L372 330" />
      {/* engine block */}
      <path className={d} d="M340 262 h112 l14 28 v58 h-126 z M352 278 h86 M352 296 h86 M352 314 h86" />
      {/* tank */}
      <path className={d} d="M378 176 C420 150 500 150 530 172 L516 214 C470 226 420 226 392 222 Z" />
      {/* seat + tail */}
      <path className={d} d="M392 196 L250 200 L218 214 L232 224 L392 222" />
      <path className={d} d="M250 200 L180 196 L170 210 L218 214" />
      {/* rear shock */}
      <path className={d} d="M318 226 L262 318" />
      <path className={d} d="M300 244 l-12 -7 M292 258 l-12 -7 M284 272 l-12 -7 M276 286 l-12 -7" opacity="0.7" />
      {/* forks */}
      <path className={d} d="M610 340 L540 136 M624 336 L554 132" />
      {/* bars, headlight, mirror */}
      <path className={d} d="M520 120 L586 104 M586 104 L600 112" />
      <circle className={d} cx="586" cy="168" r="20" />
      <path className={d} d="M548 112 L560 78 L584 74" />
      {/* exhaust */}
      <path className={d} d="M452 340 C430 380 380 386 320 384 L200 392 L188 378 L320 370" />
      {/* battery box */}
      <rect className={d} x="298" y="210" width="40" height="32" rx="3" />
      {detail && (
        <>
          {/* spokes */}
          <path className={d} d="M190 252 V428 M102 340 H278 M128 278 L252 402 M128 402 L252 278" opacity="0.25" />
          <path className={d} d="M610 252 V428 M522 340 H698 M548 278 L672 402 M548 402 L672 278" opacity="0.25" />
          {/* dimension lines */}
          <path className={d} d="M190 458 H610 M190 450 V466 M610 450 V466" opacity="0.4" />
          <path className={d} d="M740 104 V448 M732 104 H748 M732 448 H748" opacity="0.4" />
        </>
      )}
    </svg>
  );
}
