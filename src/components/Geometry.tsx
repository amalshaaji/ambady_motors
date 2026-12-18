/** Thin-line construction geometry: diamonds and circles, like a technical drawing laid over the photo. */
export default function Geometry({ className = '', variant = 'triple' }: { className?: string; variant?: 'triple' | 'single' }) {
  const unit = (cx: number, r: number, key: string) => (
    <g key={key} className="geo-unit">
      <path className="geo-line" d={`M${cx} ${450 - r * 2.3} L${cx + r * 2.3} 450 L${cx} ${450 + r * 2.3} L${cx - r * 2.3} 450 Z`} />
      <circle className="geo-line" cx={cx} cy={450} r={r} />
      <path className="geo-line" d={`M${cx} ${450 - r} L${cx + r} 450 L${cx} ${450 + r} L${cx - r} 450 Z`} />
    </g>
  );
  return (
    <svg className={`geometry ${className}`} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      {variant === 'triple' ? [unit(250, 130, 'l'), unit(720, 208, 'c'), unit(1190, 130, 'r')] : [unit(720, 208, 'c')]}
    </svg>
  );
}
