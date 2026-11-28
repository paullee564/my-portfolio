import type { CSSProperties, ReactNode } from 'react'
import { faces, faceStyle, type FaceName } from './faces'

export type IconName = 'arrow' | 'down' | 'github' | 'linkedin' | 'mail' | 'file'

export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
    down: <><path d="M12 5v14" /><path d="m6 13 6 6 6-6" /></>,
    github: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.4 4 5 5 0 0 0 19.3.5S18.2.1 15 1.8a13.4 13.4 0 0 0-7 0C4.8.1 3.7.5 3.7.5A5 5 0 0 0 3.6 4a5.4 5.4 0 0 0-1.4 3.7c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4" />,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><path d="M2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
    mail: <><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-10 6L2 7" /></>,
    file: <><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8Z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>,
  }

  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

/* A tiny solved face, used as the color key beside nav links and section headings. */
export function Swatch({ face, className = 'size-3' }: { face: FaceName; className?: string }) {
  return <span aria-hidden="true" className={`shrink-0 rounded-[3px] ${className}`} style={{ background: faces[face].sticker }} />
}

/*
 * A photo (or a colored block) cut across several stickers: the plastic gaps are drawn over it.
 * `focus` is a CSS object-position, so a face in the photo can sit inside a single sticker.
 */
export function CutBlock({ cols, rows, src, alt = '', focus = '50% 50%', caption, href, label, children }: {
  cols: number
  rows: number
  src?: string
  alt?: string
  focus?: string
  caption?: string
  href?: string
  label?: string
  children?: ReactNode
}) {
  const style: CSSProperties = {
    gridColumn: `span ${cols}`,
    gridRow: `span ${rows}`,
    gridTemplateColumns: `repeat(${cols}, 1fr)`,
    gridTemplateRows: `repeat(${rows}, 1fr)`,
  }
  const inner = (
    <>
      {src && <img src={src} alt={alt} draggable={false} className="absolute inset-0 size-full object-cover" style={{ objectPosition: focus }} />}
      {Array.from({ length: cols * rows }, (_, index) => <span key={index} aria-hidden="true" className="cut-line" />)}
      {children && <span className="cut-content">{children}</span>}
      {caption && <span className="cut-caption" aria-hidden="true">{caption}</span>}
    </>
  )
  if (href) {
    const external = !href.startsWith('#') && !href.startsWith('mailto:')
    return (
      <a href={href} aria-label={label} className={`cut-block cut-link${src ? ' is-photo' : ''}`} style={style} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {inner}
        <Icon name={href.startsWith('#') ? 'down' : 'arrow'} className="sticker-arrow size-5" />
      </a>
    )
  }
  return <div className={`cut-block${src ? ' is-photo' : ''}`} style={style}>{inner}</div>
}

/* A reading section below the cube. The heading's last words wear its face's color. */
export function Section({ id, face, heading, children }: { id: string; face: FaceName; heading: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} style={faceStyle(face)} className="scroll-mt-20 border-t border-plastic-line py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <h2 id={`${id}-heading`} className="section-heading lg:sticky lg:top-24 lg:self-start">{heading}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
