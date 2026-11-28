import { useCallback, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { facts, job, profile, projects, roles } from '../content'
import { faceStyle, type FaceName } from './faces'
import { CutBlock, Swatch } from './ui'

type Side = 'front' | 'right' | 'back' | 'left' | 'top' | 'bottom'

/* Where each side sits on the cube, and the rotation that brings it to face the viewer. */
const sides: Record<Side, { face: FaceName; name: string; place: string; view: { x: number; y: number } }> = {
  front: { face: 'white', name: 'Hi', place: 'translateZ(var(--half))', view: { x: 0, y: 0 } },
  right: { face: 'yellow', name: 'About', place: 'rotateY(90deg) translateZ(var(--half))', view: { x: 0, y: -90 } },
  back: { face: 'blue', name: 'Work', place: 'rotateY(180deg) translateZ(var(--half))', view: { x: 0, y: -180 } },
  left: { face: 'orange', name: 'Experience', place: 'rotateY(-90deg) translateZ(var(--half))', view: { x: 0, y: 90 } },
  top: { face: 'green', name: 'Life', place: 'rotateX(90deg) translateZ(var(--half))', view: { x: -90, y: 0 } },
  bottom: { face: 'red', name: 'Contact', place: 'rotateX(-90deg) translateZ(var(--half))', view: { x: 90, y: 0 } },
}
const order: Side[] = ['front', 'right', 'back', 'left', 'top', 'bottom']

/* The side facing the viewer for a snapped rotation. */
function sideAt(x: number, y: number): Side {
  if (x <= -45) return 'top'
  if (x >= 45) return 'bottom'
  const turn = ((Math.round(y / 90) % 4) + 4) % 4
  return (['front', 'left', 'back', 'right'] as const)[turn] ?? 'front'
}

/* The nearest copy of `target` to `current`, so the cube never spins the long way round. */
function nearest(target: number, current: number) {
  return target + Math.round((current - target) / 360) * 360
}

/*
 * One idea per side, painted across all nine stickers: a photo or a few words in big type.
 * The detail lives in the sections below; each side links down to its section.
 */
function FaceContent({ side }: { side: Side }) {
  const [gpa] = facts
  const [lead] = roles
  const content: Record<Side, ReactNode> = {
    front: (
      <CutBlock cols={3} rows={3} src={profile.heroPhoto.src} alt={profile.heroPhoto.alt} focus="50% 18%" caption="Hi, I’m Paul" />
    ),
    right: (
      <CutBlock cols={3} rows={3} href="#about" label="About Paul">
        <span className="poster">
          <span className="poster-big">{gpa?.value ?? 'UVA'}</span>
          <span className="poster-small">GPA in computer science at UVA, class of 2028</span>
        </span>
      </CutBlock>
    ),
    back: (
      <CutBlock cols={3} rows={3} href="#work" label="Paul's projects">
        <span className="poster">
          <span className="poster-big">{projects.length}</span>
          <span className="poster-small">Projects built for real people</span>
        </span>
      </CutBlock>
    ),
    left: (
      <CutBlock cols={3} rows={3} href="#experience" label="Paul's experience">
        <span className="poster">
          <span className="poster-mid">AI agents at {lead?.company ?? 'work'}</span>
          <span className="poster-small">SWE intern, summer 2026</span>
        </span>
      </CutBlock>
    ),
    top: (
      <CutBlock cols={3} rows={3} src={job.photo.src} alt={job.photo.alt} focus="50% 30%" caption="Yes, I drive the campus bus" href="#life" label="Life outside code" />
    ),
    bottom: (
      <CutBlock cols={3} rows={3} href={`mailto:${profile.email}`} label={`Email ${profile.email}`}>
        <span className="poster">
          <span className="poster-big">Say<br />hi</span>
          <span className="poster-small">{profile.email.replace('@', '\u200b@')}</span>
        </span>
      </CutBlock>
    ),
  }
  return <>{content[side]}</>
}

/* The hero cube: drag it, or pick a side with the buttons below it. Each side previews one section. */
export function Cube() {
  const [rotation, setRotation] = useState({ x: -16, y: -28 })
  const [dragging, setDragging] = useState(false)
  const justDragged = useRef(false)
  const drag = useRef<{ startX: number; startY: number; from: { x: number; y: number }; moved: boolean } | null>(null)
  const current = sideAt(Math.round(rotation.x / 90) * 90, rotation.y)

  const snapTo = useCallback((x: number, y: number) => {
    const snappedX = Math.max(-90, Math.min(90, Math.round(x / 90) * 90))
    // Top and bottom are read upright, so straighten the spin when tipping onto them.
    const snappedY = snappedX === 0 ? Math.round(y / 90) * 90 : Math.round(y / 360) * 360
    setRotation({ x: snappedX, y: snappedY })
  }, [])

  const show = (side: Side) => {
    const view = sides[side].view
    setRotation((r) => ({ x: view.x, y: nearest(view.y, r.y) }))
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    drag.current = { startX: event.clientX, startY: event.clientY, from: rotation, moved: false }
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    const dx = event.clientX - d.startX
    const dy = event.clientY - d.startY
    if (!d.moved && Math.hypot(dx, dy) < 6) return
    if (!d.moved) {
      d.moved = true
      setDragging(true)
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    setRotation({ x: Math.max(-90, Math.min(90, d.from.x - dy * 0.45)), y: d.from.y + dx * 0.45 })
  }
  const endDrag = () => {
    const d = drag.current
    drag.current = null
    if (d?.moved) {
      justDragged.current = true
      window.setTimeout(() => { justDragged.current = false }, 0)
      setDragging(false)
      snapTo(rotation.x, rotation.y)
    }
  }
  /* A drag that ends over a link must not also follow it. */
  const onClickCapture = (event: MouseEvent) => {
    if (justDragged.current) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return (
    <div className="cube-wrap">
      <div
        className="cube-scene"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        <div className={`cube${dragging ? ' is-dragging' : ''}`} style={{ '--rx': `${rotation.x}deg`, '--ry': `${rotation.y}deg` } as CSSProperties}>
          {order.map((side) => (
            <figure
              key={side}
              className="cube-side face"
              style={{ ...faceStyle(sides[side].face), transform: sides[side].place }}
              aria-label={sides[side].name}
              aria-hidden={side !== current}
              inert={side !== current}
            >
              <FaceContent side={side} />
            </figure>
          ))}
        </div>
      </div>

      <fieldset className="mt-[calc(var(--s)*0.22)] flex flex-wrap justify-center gap-1.5 border-0 p-0">
        <legend className="sr-only">Turn the cube to a side</legend>
        {order.map((side) => (
          <button
            key={side}
            type="button"
            onClick={() => show(side)}
            aria-pressed={side === current}
            className="side-button"
          >
            <Swatch face={sides[side].face} />{sides[side].name}
          </button>
        ))}
      </fieldset>
      <p className="mt-3 text-center text-sm text-body-soft" aria-live="polite">
        <span className="max-md:hidden">Drag the cube or pick a side.</span>
        <span className="md:hidden">Swipe the cube or pick a side.</span>
        <span className="sr-only"> Showing {sides[current].name}.</span>
      </p>
    </div>
  )
}
