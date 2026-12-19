import { useId } from 'react'
import engine from '../cad/engine-block.svg?raw'
import brake from '../cad/disc-brake.svg?raw'
import fork from '../cad/front-fork.svg?raw'
import diagnostics from '../cad/diagnostic-tool.svg?raw'

export function Drawing({ index }: { index: number }) {
  const prefix = useId().replace(/[^a-z0-9]/gi, '') + '-'
  const markup = [engine, brake, fork, diagnostics][index]
    .replaceAll('id="', 'id="' + prefix).replaceAll('href="#', 'href="#' + prefix)
  return <div className="drawing" aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup }} />
}

export function Arrow({ direction = 'right' }: { direction?: 'up'|'right'|'out'|'down'|'left' }) {
  return <svg className={'arrow ' + direction} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M2 12H21M13 4l8 8-8 8" />
  </svg>
}

export function Brand() {
  const filter = useId().replace(/[^a-z0-9]/gi, '') + '-logo'
  return <a href="#top" className="brand flex items-center" aria-label="Ambady Motors home">
    <svg viewBox="145 502 1004 174" aria-hidden="true" width="250" height="43">
      {/* Knock out the black canvas and render white lettering in ink on light surfaces. */}
      <filter id={filter} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
        <feColorMatrix values="1 -.914 0 0 0
                               0 .086 0 0 0
                               0 0 .082 0 0
                               1 0 0 0 0" />
      </filter>
      <image href="/ambady-motors.png" width="1254" height="1254" filter={'url(#' + filter + ')'} />
    </svg>
  </a>
}

export function Photo({ name, alt }: { name: string; alt: string }) {
  const sizes = [800,1600]
  return <img src={'/photos/' + name + '-' + sizes[1] + '.webp'}
    srcSet={sizes.map(w => '/photos/' + name + '-' + w + '.webp ' + w + 'w').join(', ')}
    sizes="100vw" alt={alt} loading="lazy"
    className={'photo ' + name} />
}

export type Selection = { list: string[]; toggle: (name: string) => void }
export function Add({ name, selection, short }: { name: string; selection: Selection; short?: boolean }) {
  const added = selection.list.includes(name)
  return <button type="button" className="add flex items-center" aria-pressed={added}
    aria-label={(added ? 'Remove from enquiry — ' : 'Add to enquiry — ') + name}
    onClick={() => selection.toggle(name)}>
    <span key={String(added)} aria-hidden="true">{added ? '✓' : '+'}</span>
    {added ? 'Added to Enquiry' : short ? 'Add to Enquiry' : 'Add to Enquiry List'}
  </button>
}
