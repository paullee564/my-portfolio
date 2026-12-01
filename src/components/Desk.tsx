import { useCallback, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { baking as bakes, job, nowReading, profile, projects, roles } from '../content'
import { Icon } from './ui'
import { useStory, type StoryId } from './storyContext'

/* Where an object sits on the desk at 768px and up: left/top in % of the desk, width in % of its width, rotation in degrees. */
type Spot = { x: number; y: number; w: number; r: number }

let topZ = 10

/*
 * Something lying on the desk. With a mouse or pen it can be picked up and thrown: while held it
 * tracks the pointer exactly; on release it glides on with its release speed and slides back
 * inside the desk if it was thrown past an edge. A click without a drag opens its story.
 * Touch never drags, so a finger on an object still scrolls the page.
 */
function DeskItem({ spot, story, focusId, onActivate, pressed, onMoved, label, span, className = '', children }: {
  spot: Spot
  story?: StoryId
  focusId?: string
  /* A toy rather than a story: what a click does. */
  onActivate?: () => void
  pressed?: boolean
  /* Told the object's drag offset whenever it moves (the lamp's light follows it). */
  onMoved?: (offset: { x: number; y: number }) => void
  label?: string
  span?: 1 | 2
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement | null>(null)
  const offset = useRef({ x: 0, y: 0 })
  const vel = useRef({ x: 0, y: 0 })
  const frame = useRef(0)
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number; moved: boolean; samples: { t: number; x: number; y: number }[] } | null>(null)
  const justDragged = useRef(false)
  const { open } = useStory()

  const paint = () => {
    if (ref.current) ref.current.style.translate = `${offset.current.x}px ${offset.current.y}px`
    onMoved?.(offset.current)
  }

  /* How far the object sits outside the desk on each axis (0 when inside). */
  const overflow = () => {
    const el = ref.current
    const desk = el?.closest('.desk-surface')
    if (!el || !desk) return { x: 0, y: 0 }
    const a = el.getBoundingClientRect()
    const d = desk.getBoundingClientRect()
    const pad = 8
    const x = a.left < d.left + pad ? d.left + pad - a.left : a.right > d.right - pad ? d.right - pad - a.right : 0
    const y = a.top < d.top + pad ? d.top + pad - a.top : a.bottom > d.bottom - pad ? d.bottom - pad - a.bottom : 0
    return { x, y }
  }

  const glide = () => {
    cancelAnimationFrame(frame.current)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) vel.current = { x: 0, y: 0 }
    let last = performance.now()
    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000)
      last = now
      const out = overflow()
      for (const axis of ['x', 'y'] as const) {
        // Friction while sliding on the desk; a soft spring pulls it back over an edge.
        vel.current[axis] *= Math.pow(0.0025, dt)
        vel.current[axis] += out[axis] * 60 * dt
        offset.current[axis] += vel.current[axis] * dt
      }
      paint()
      const still = Math.abs(vel.current.x) < 4 && Math.abs(vel.current.y) < 4 && Math.abs(out.x) < 0.5 && Math.abs(out.y) < 0.5
      if (!still) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch' || event.button !== 0) return
    if (!window.matchMedia('(min-width: 48rem)').matches) return
    cancelAnimationFrame(frame.current)
    drag.current = { sx: event.clientX, sy: event.clientY, ox: offset.current.x, oy: offset.current.y, moved: false, samples: [] }
  }
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const d = drag.current
    if (!d) return
    const dx = event.clientX - d.sx
    const dy = event.clientY - d.sy
    if (!d.moved && Math.hypot(dx, dy) < 5) return
    if (!d.moved) {
      // Picked up: it comes to the top of the pile. A plain click leaves the pile as it is.
      d.moved = true
      topZ += 1
      event.currentTarget.style.zIndex = String(topZ)
      event.currentTarget.setPointerCapture(event.pointerId)
      event.currentTarget.classList.add('is-held')
    }
    offset.current = { x: d.ox + dx, y: d.oy + dy }
    const t = performance.now()
    d.samples.push({ t, ...offset.current })
    while (d.samples.length > 2 && t - (d.samples[0]?.t ?? t) > 80) d.samples.shift()
    paint()
  }
  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const d = drag.current
    drag.current = null
    if (!d?.moved) return
    event.currentTarget.classList.remove('is-held')
    justDragged.current = true
    window.setTimeout(() => { justDragged.current = false }, 0)
    const first = d.samples[0]
    const last = d.samples[d.samples.length - 1]
    const span = first && last ? (last.t - first.t) / 1000 : 0
    vel.current = span > 0.008 && first && last ? { x: (last.x - first.x) / span, y: (last.y - first.y) / span } : { x: 0, y: 0 }
    glide()
  }
  /* A drag that ends over a link must not also follow it. */
  const onClickCapture = (event: MouseEvent) => {
    if (justDragged.current) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  const style = { '--x': `${spot.x}%`, '--y': `${spot.y}%`, '--w': `${spot.w}%`, '--r': `${spot.r}deg` } as CSSProperties
  const shared = {
    style,
    'data-span': span,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
    onClickCapture,
    draggable: false,
    className: `desk-item paper-shadow ${className}`,
  }

  if (story || onActivate) {
    return (
      <button
        type="button"
        ref={(el) => { ref.current = el }}
        data-story={story}
        aria-label={label}
        aria-haspopup={story ? 'dialog' : undefined}
        aria-pressed={pressed}
        onClick={(event) => {
          if (justDragged.current) return
          if (story) open(story, event.currentTarget, focusId)
          else onActivate?.()
        }}
        {...shared}
      >
        {children}
      </button>
    )
  }
  return <div ref={(el) => { ref.current = el }} {...shared}>{children}</div>
}

const cubeColors = ['#f2f2ee', '#ffd500', '#0b5bc9', '#d0233f', '#f2f2ee', '#00a865', '#ff5f14', '#ffd500', '#f2f2ee']

/* Seen from straight above: a brass desk lamp with a dark green enamel shade. */
function LampArt({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <circle cx="168" cy="172" r="30" fill="#2c2a26" />
      <circle cx="168" cy="172" r="20" fill="#3b3833" />
      <path d="M168 172 L118 120 L84 84" stroke="#b8925a" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="118" cy="120" r="7" fill="#c9a36a" />
      <circle cx="78" cy="78" r="62" fill="#1f3a30" />
      <circle cx="78" cy="78" r="50" fill="#2a4a3d" />
      <circle cx="78" cy="78" r="16" fill={on ? '#fff3d0' : '#6d6a60'} />
      {on && <circle cx="78" cy="78" r="26" fill="#ffe7a8" opacity=".35" />}
    </svg>
  )
}

function MugArt() {
  return (
    <svg viewBox="0 0 150 120" aria-hidden="true">
      <circle cx="104" cy="74" r="40" fill="none" stroke="#2a160b" strokeOpacity=".35" strokeWidth="5" strokeDasharray="190 40" />
      <rect x="86" y="44" width="34" height="18" rx="9" fill="#e9e4dc" />
      <circle cx="56" cy="56" r="46" fill="#e9e4dc" />
      <circle cx="56" cy="56" r="37" fill="#3a2214" />
      <ellipse cx="46" cy="44" rx="12" ry="6" fill="#6b4630" opacity=".7" />
    </svg>
  )
}

function PlantArt() {
  // A potted plant from above: long leaves fanning out of the pot, alternating length and shade.
  const leaves = [0, 40, 80, 120, 160, 200, 240, 280, 320]
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      {leaves.map((angle, index) => {
        const tip = index % 2 ? 22 : 6
        return (
          <g key={angle} transform={`rotate(${angle + (index % 2 ? 14 : 0)} 100 100)`}>
            <path d={`M100 100 C 80 76, 84 ${tip + 26}, 100 ${tip} C 116 ${tip + 26}, 120 76, 100 100 Z`} fill={['#2f6b3c', '#468a4c', '#3a7a44'][index % 3]} />
            <path d={`M100 98 L100 ${tip + 8}`} stroke="#a9cfa2" strokeOpacity=".4" strokeWidth="1.5" />
          </g>
        )
      })}
      <circle cx="100" cy="100" r="30" fill="#2b2b2b" />
      <circle cx="100" cy="100" r="24" fill="#3b2a1d" />
    </svg>
  )
}

function PencilArt() {
  return (
    <svg viewBox="0 0 240 20" aria-hidden="true">
      <rect x="22" y="3" width="190" height="14" fill="#f2c230" />
      <rect x="22" y="3" width="190" height="4" fill="#f7d65e" />
      <rect x="196" y="3" width="14" height="14" fill="#b9b9b9" />
      <rect x="210" y="3" width="26" height="14" rx="4" fill="#e78c8c" />
      <path d="M22 3 L2 10 L22 17 Z" fill="#e2bf8f" />
      <path d="M9 7.6 L2 10 L9 12.4 Z" fill="#333" />
    </svg>
  )
}

/* The whole site: Paul's desk under a lamp. Every object is real content and opens its story full screen. */
export function Desk() {
  const [lead] = roles
  const baking = bakes.favorites[1]
  const results = lead?.results?.slice(0, 3) ?? []
  const [lampOn, setLampOn] = useState(true)
  const lightRef = useRef<HTMLDivElement>(null)
  const moveLight = useCallback((offset: { x: number; y: number }) => {
    if (lightRef.current) lightRef.current.style.translate = `${offset.x}px ${offset.y}px`
  }, [])
  const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  return (
    <section id="intro" aria-labelledby="intro-heading" className="desk pt-6 pb-4" data-lamp={lampOn ? 'on' : 'off'}>
      <div className="desk-surface">
        {/* The résumé: the hero's words and its main action. */}
        <DeskItem spot={{ x: 1, y: 3, w: 39.5, r: -1.2 }} span={2} className="sheet p-6 sm:p-8 md:p-[2.6cqw]">
          <h1 id="intro-heading" className="display text-[clamp(3.5rem,8cqw,7rem)]">Paul<br />Lee</h1>
          <p className="mt-5 max-w-[34ch] text-pretty text-lg leading-snug sm:text-xl">{profile.intro}</p>
          <p className="mt-4 text-base font-semibold"><span className="mark">Looking for a {profile.nextStop.long}.</span></p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a href={profile.resume} target="_blank" rel="noreferrer" className="action action-primary"><Icon name="file" className="size-5" />Résumé (PDF)</a>
            <a href={`mailto:${profile.email}`} className="action action-quiet"><Icon name="mail" className="size-5" />Email me</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="action action-quiet !px-2.5" aria-label="GitHub"><Icon name="github" className="size-5" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="action action-quiet !px-2.5" aria-label="LinkedIn"><Icon name="linkedin" className="size-5" /></a>
          </div>
        </DeskItem>

        <DeskItem spot={{ x: 42, y: 6, w: 32, r: -2 }} span={2} story="work" label="Open Work: three projects" className="laptop">
          <span className="laptop-screen block">
            <span className="laptop-display">
              <span className="laptop-bar"><i /><i /><i /><span className="ml-2">~/projects</span></span>
              <span className="laptop-files">
                {projects.slice(0, 3).map((project) => (
                  <span key={project.title}>
                    <strong>{slug(project.title)}/</strong>
                    <span>{project.stat.value} {project.stat.label.toLowerCase()}</span>
                  </span>
                ))}
              </span>
            </span>
          </span>
          <span className="laptop-hinge block" />
          <span className="laptop-deck block"><span className="laptop-keys block" /><span className="laptop-pad block" /></span>
        </DeskItem>

        <DeskItem spot={{ x: 64, y: 47, w: 12, r: 6 }} story="contact" label="Open Contact" className="sticky-note max-md:order-4">
          <span className="block text-2xl font-extrabold tracking-tight [font-stretch:120%]">Say hi</span>
          <span className="mt-2 block text-xs font-semibold">{profile.email.replace('@', '​@')}</span>
        </DeskItem>

        <DeskItem spot={{ x: 78, y: 30, w: 15, r: 5 }} story="about" label="Open About" className="polaroid">
          <figure className="m-0">
            <img src={profile.heroPhoto.src} alt={profile.heroPhoto.alt} draggable={false} className="object-[50%_18%]" />
            <figcaption>Hi, I’m Paul</figcaption>
          </figure>
        </DeskItem>

        {lead && (
          <DeskItem spot={{ x: 57, y: 69, w: 14, r: -7 }} story="experience" label={`Open Experience: ${lead.title} at ${lead.company}`} className="badge max-md:order-5">
            <span className="badge-slot" aria-hidden="true" />
            <span className="block text-lg font-extrabold leading-tight tracking-tight [font-stretch:112%]">{lead.company}</span>
            <span className="mt-1 block text-sm font-semibold">{lead.title}</span>
            <span className="block text-sm text-ink-soft">{lead.period}</span>
            <span className="mt-3 flex gap-3 border-t border-rule pt-3 text-sm font-bold tabular-nums">
              {results.map((result) => <span key={result.label}>{result.value}</span>)}
            </span>
          </DeskItem>
        )}

        <DeskItem spot={{ x: 44, y: 70, w: 10, r: -10 }} story="reading" label={`Reading ${nowReading.title}. Open Reading`} className="book">
          {nowReading.cover ? <img src={nowReading.cover.src} alt={nowReading.cover.alt} draggable={false} /> : <span className="block p-4 font-bold">{nowReading.title}</span>}
        </DeskItem>

        <DeskItem spot={{ x: 24, y: 70, w: 15, r: -5 }} story="bus" label={`Open ${job.title}`} className="polaroid max-md:order-7">
          <figure className="m-0">
            <img src={job.photo.src} alt={job.photo.alt} draggable={false} className="object-[50%_30%]" />
            <figcaption>Yes, I drive the campus bus</figcaption>
          </figure>
        </DeskItem>

        {baking && (
          <DeskItem spot={{ x: 80, y: 66, w: 13, r: 8 }} story="baking" label="Open Baking" className="polaroid max-md:order-7">
            <figure className="m-0">
              <img src={baking.src} alt={baking.alt} draggable={false} />
              <figcaption>Homemade {baking.name.toLowerCase()}</figcaption>
            </figure>
          </DeskItem>
        )}

        {/* Desk things: drag them around; the lamp switches on and off. */}
        <DeskItem spot={{ x: 32, y: 0, w: 8, r: 0 }} className="prop max-md:hidden"><span className="sr-only">A mug of coffee</span><MugArt /></DeskItem>
        <DeskItem spot={{ x: -2, y: 74, w: 13, r: 20 }} className="prop max-md:hidden"><span className="sr-only">A potted plant</span><PlantArt /></DeskItem>
        <DeskItem spot={{ x: 3, y: 90, w: 15, r: -8 }} className="prop max-md:hidden"><span className="sr-only">A pencil</span><PencilArt /></DeskItem>
        <DeskItem spot={{ x: 74, y: 84, w: 4.5, r: 16 }} className="toy-cube max-md:hidden">
          <span className="sr-only">A Rubik’s cube</span>
          {cubeColors.map((color, index) => <span key={index} style={{ background: color }} />)}
        </DeskItem>
        <DeskItem
          spot={{ x: 82, y: -6, w: 19, r: 0 }}
          onActivate={() => setLampOn((on) => !on)}
          onMoved={moveLight}
          pressed={lampOn}
          label="Desk lamp"
          className="lamp max-md:hidden"
        >
          <LampArt on={lampOn} />
        </DeskItem>

        <div ref={lightRef} className="lamp-light max-md:hidden" style={{ '--lx': '84%', '--ly': '20%' } as CSSProperties} aria-hidden="true" />
        <div className="lamp-dark max-md:hidden" aria-hidden="true" />
      </div>
    </section>
  )
}
