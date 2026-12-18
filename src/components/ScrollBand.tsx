/** Oversized outlined type that slides sideways with the scroll, faster when you scroll faster. */
export default function ScrollBand({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  const line = [...words, ...words, ...words];
  return (
    <div className="scroll-band" data-band={reverse ? 'rev' : 'fwd'} aria-hidden="true">
      <div className="scroll-band-track">
        {line.map((w, i) => (
          <span key={i} className={i % 2 ? 'is-solid' : ''}>
            {w}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
