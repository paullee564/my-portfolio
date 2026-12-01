import { useEffect, useRef } from 'react'
import { comingSoon } from '../content'
import { enter } from './useCountUp'
import { cities, mainland, project, sardinia, sicily, toPath, viewBox } from './italy'

/*
 * Coming-soon pages for activities that have a place in the room but no page yet. Each still gets its
 * surface: a passport waiting for stamps, a camera viewfinder in the darkroom.
 */

/* ---------- Study abroad: the globe, opened as a passport ---------- */

/* Italy drawn in passport ink, its outline tracing itself in, with a pin dropping on Siena. */
function ItalyMap() {
  const [sx, sy] = project(cities.siena.at)
  return (
    <figure className="m-0 w-full">
    <figcaption className="sr-only">Map of Italy with {comingSoon.abroad.city} marked in Tuscany, between Florence and Rome.</figcaption>
    <svg className="italy mx-auto block" viewBox={viewBox} aria-hidden="true">
      <text className="italy-sea" x="140" y="335">Mar Tirreno</text>
      <text className="italy-sea" x="250" y="120">Mar Adriatico</text>
      {[mainland, sicily, sardinia].map((shape, index) => (
        <path key={index} className="italy-land" d={toPath(shape)} pathLength={1} />
      ))}
      {[cities.florence, cities.rome].map((city) => {
        const [x, y] = project(city.at)
        return (
          <g key={city.name} className="italy-city">
            <circle cx={x} cy={y} r="3.5" />
            <text x={x + 8} y={y + 4}>{city.name}</text>
          </g>
        )
      })}
      {/* Siena: a red dot with a pulse, and a callout line out into the sea to its label. */}
      <g className="italy-pin">
        <circle className="italy-pulse" cx={sx} cy={sy} r="7" style={{ transformOrigin: `${sx}px ${sy}px` }} />
        <polyline className="italy-leader" points={`${sx - 4},${sy + 3} ${sx - 48},${sy + 40} ${sx - 140},${sy + 40}`} />
        <circle cx={sx} cy={sy} r="5.5" />
        <text className="italy-pin-label" x={sx - 140} y={sy + 33}>{comingSoon.abroad.city}</text>
        <text className="italy-pin-sub" x={sx - 140} y={sy + 56}>Tuscany</text>
      </g>
    </svg>
    </figure>
  )
}

export function StudyAbroad() {
  const { city, country } = comingSoon.abroad
  return (
    <article aria-labelledby="abroad-heading" className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-10 lg:pt-24">
      <div className="passport enter" style={enter(0)}>
        <div className="passport-page">
          <p className="page-kicker">Passport · Visas</p>
          <h2 id="abroad-heading" className="section-heading">Study abroad in <em>{city}.</em></h2>
          <p className="mt-6 max-w-[30ch] text-xl leading-snug">I’m heading to {city}, {country}, to study abroad. {comingSoon.abroad.line}</p>
          <p className="stamp-soon stamp-soon-small"><span>Coming</span><b>Soon</b><span>{city}</span></p>
          <p className="passport-mrz" aria-hidden="true">P&lt;&lt;&lt;&lt;LEE&lt;&lt;PAUL&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</p>
        </div>
        <div className="passport-page passport-map">
          <ItalyMap />
        </div>
      </div>
    </article>
  )
}

/* ---------- Photography & video: the camera, opened as its viewfinder ---------- */

/* A running timecode (hh:mm:ss:ff at 24 fps), written straight to the element so it never re-renders the page. */
function Timecode() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now()
    const pad = (n: number) => String(n).padStart(2, '0')
    const id = window.setInterval(() => {
      const frames = Math.floor(((performance.now() - start) / 1000) * 24)
      const s = Math.floor(frames / 24)
      if (ref.current) ref.current.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frames % 24)}`
    }, 1000 / 24)
    return () => window.clearInterval(id)
  }, [])
  return <span ref={ref} className="tabular-nums">00:00:00:00</span>
}

export function Photography() {
  return (
    <article aria-labelledby="photo-heading" className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-10 lg:pt-24">
      <div className="viewfinder enter" style={enter(0)}>
        <i className="vf-corner vf-tl" aria-hidden="true" /><i className="vf-corner vf-tr" aria-hidden="true" />
        <i className="vf-corner vf-bl" aria-hidden="true" /><i className="vf-corner vf-br" aria-hidden="true" />
        <p className="vf-hud vf-hud-left" aria-hidden="true"><span className="rec-dot" />REC</p>
        <p className="vf-hud vf-hud-right" aria-hidden="true"><Timecode /></p>
        <div className="vf-center">
          <span className="vf-focus" aria-hidden="true" />
          <p className="page-kicker">Photography &amp; video</p>
          <h2 id="photo-heading" className="section-heading">Still <em>developing.</em></h2>
          <p className="mt-5 max-w-[34ch] text-lg leading-snug text-[#e9d6d0]">{comingSoon.photo.line} Coming soon.</p>
        </div>
        <p className="vf-hud vf-hud-bottom" aria-hidden="true"><span>4K</span><span>24p</span><span className="vf-battery" /></p>
      </div>

      {/* An unexposed roll: frame numbers along the edge, nothing on it yet. */}
      <div className="filmstrip enter mt-12" style={enter(1)} aria-hidden="true">
        {['1', '1A', '2', '2A', '3', '3A'].map((frame) => (
          <span key={frame} className="film-frame"><b>{frame}</b></span>
        ))}
      </div>
    </article>
  )
}
