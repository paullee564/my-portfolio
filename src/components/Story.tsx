import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { StoryContext, type StoryId } from './storyContext'
import { About } from '../sections/About'
import { Work } from '../sections/Work'
import { Experience } from '../sections/Experience'
import { Life } from '../sections/Life'
import { Contact } from '../sections/Contact'
import { Baking, Bus, Cubing, Lifting, Reading, Running, Trips } from '../sections/Hobbies'
import { Photography, StudyAbroad } from '../sections/ComingSoon'
import { Icon } from './ui'


/* Each story opens in the material of the object it came from. */
type Tone = 'card' | 'paper' | 'highlight' | 'screen' | 'album' | 'track' | 'rubber' | 'counter' | 'library' | 'mat' | 'road' | 'map' | 'wall' | 'cork' | 'passport' | 'darkroom'
const stories: Record<StoryId, { title: string; tone: Tone; body: (focus?: string) => ReactNode }> = {
  about: { title: 'About', tone: 'wall', body: () => <About /> },
  work: { title: 'Work', tone: 'screen', body: (focus) => <Work focus={focus} /> },
  experience: { title: 'Experience', tone: 'cork', body: () => <Experience /> },
  life: { title: 'Life', tone: 'album', body: () => <Life /> },
  contact: { title: 'Contact', tone: 'highlight', body: () => <Contact /> },
  running: { title: 'Running', tone: 'track', body: () => <Running /> },
  lifting: { title: 'Lifting', tone: 'rubber', body: () => <Lifting /> },
  baking: { title: 'Baking', tone: 'counter', body: () => <Baking /> },
  reading: { title: 'Reading', tone: 'library', body: () => <Reading /> },
  cubing: { title: 'Cubing', tone: 'mat', body: () => <Cubing /> },
  bus: { title: 'Driving for UTS', tone: 'road', body: () => <Bus /> },
  trips: { title: 'Road trips', tone: 'map', body: () => <Trips /> },
  abroad: { title: 'Study abroad', tone: 'passport', body: () => <StudyAbroad /> },
  photo: { title: 'Photography & video', tone: 'darkroom', body: () => <Photography /> },
}
const isStory = (value: string): value is StoryId => value in stories


/* Zoom curve: steep at the start so a long move still feels quick, then a soft landing. */
const ZOOM = 'cubic-bezier(0.32, 0.72, 0, 1)'
const OUT = 'cubic-bezier(0.25, 1, 0.5, 1)'

/* The transform that lays the full-screen panel exactly over `el`, rotation included. */
function transformOnto(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const rotate = getComputedStyle(el).rotate
  const sx = el.offsetWidth / window.innerWidth
  const sy = el.offsetHeight / window.innerHeight
  const dx = rect.left + rect.width / 2 - window.innerWidth / 2
  const dy = rect.top + rect.height / 2 - window.innerHeight / 2
  return `translate(${dx}px, ${dy}px) rotate(${rotate === 'none' ? '0deg' : rotate}) scale(${sx}, ${sy})`
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/*
 * Owns the open story: a modal <dialog> whose panel grows out of the clicked object
 * and shrinks back onto it. Escape, the close button and the browser's Back button all close it;
 * each story has its own #hash, so it can be linked to directly.
 */
export function StoryProvider({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<StoryId | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const origin = useRef<HTMLElement | null>(null)
  const focusTarget = useRef<string | undefined>(undefined)
  const [focus, setFocus] = useState<string | undefined>(undefined)
  const onClosed = useRef<(() => void) | undefined>(undefined)
  const phase = useRef<'closed' | 'opening' | 'open' | 'closing'>('closed')
  const running = useRef<Animation[]>([])
  const swapping = useRef(false)

  const findOrigin = (id: StoryId) => document.querySelector<HTMLElement>(`[data-story="${id}"]`)

  const finishClose = useCallback(() => {
    // Drop every finished animation so no held end frame lingers into the next open.
    for (const el of [panelRef.current, contentRef.current, scrimRef.current]) el?.getAnimations().forEach((animation) => animation.cancel())
    running.current = []
    phase.current = 'closed'
    dialogRef.current?.close()
    document.documentElement.style.overflow = ''
    if (origin.current) {
      origin.current.style.visibility = ''
      origin.current.focus({ preventScroll: true })
    }
    const done = onClosed.current
    onClosed.current = undefined
    setOpenId(null)
    done?.()
  }, [])

  const animateClose = useCallback(() => {
    if (phase.current === 'closed' || phase.current === 'closing') return
    const panel = panelRef.current
    const content = contentRef.current
    const scrim = scrimRef.current
    if (!panel || !content || !scrim) return finishClose()
    // Caught mid-open: run the same motion backwards from where it is.
    if (phase.current === 'opening' && running.current.length) {
      phase.current = 'closing'
      running.current.forEach((animation) => animation.reverse())
      Promise.all(running.current.map((animation) => animation.finished)).then(finishClose, finishClose)
      return
    }
    phase.current = 'closing'
    if (reducedMotion() || !origin.current) {
      const fade = panel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: 'forwards' })
      scrim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: 'forwards' })
      fade.finished.then(finishClose, finishClose)
      return
    }
    content.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, easing: 'ease-out', fill: 'forwards' })
    scrim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, delay: 60, easing: 'ease-out', fill: 'forwards' })
    const shrink = panel.animate(
      [{ transform: 'none', borderRadius: '0px' }, { transform: transformOnto(origin.current), borderRadius: '6px' }],
      { duration: 400, delay: 60, easing: ZOOM, fill: 'forwards' },
    )
    running.current = [shrink]
    shrink.finished.then(finishClose, finishClose)
  }, [finishClose])

  /* Close through history when the story pushed an entry, so Back and the close button agree. */
  const requestClose = useCallback(() => {
    if ((history.state as { story?: string } | null)?.story) history.back()
    else {
      history.replaceState(null, '', location.pathname)
      animateClose()
    }
  }, [animateClose])

  const open = useCallback((id: StoryId, from?: HTMLElement | null, focusId?: string, closed?: () => void) => {
    if (phase.current !== 'closed') return
    origin.current = from ?? findOrigin(id)
    focusTarget.current = focusId
    onClosed.current = closed
    setFocus(focusId)
    history.pushState({ story: id }, '', `#${id}`)
    setOpenId(id)
  }, [])

  /* From inside one story to another: the panel stays, its page crossfades, and closing fades instead of zooming. */
  const go = useCallback((id: StoryId) => {
    if (phase.current !== 'open') return
    const content = contentRef.current
    const swap = () => {
      if (origin.current) origin.current.style.visibility = ''
      origin.current = null
      setFocus(undefined)
      // Keep whether this story pushed a history entry, so closing still knows whether to go Back.
      const pushed = Boolean((history.state as { story?: string } | null)?.story)
      history.replaceState(pushed ? { story: id } : null, '', `#${id}`)
      swapping.current = true
      setOpenId(id)
    }
    if (!content || reducedMotion()) return swap()
    content.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease-out', fill: 'forwards' }).finished.then(swap, swap)
  }, [])

  // Run the zoom once the dialog has rendered with its story.
  useEffect(() => {
    if (!openId) return
    if (swapping.current) {
      swapping.current = false
      const panel = panelRef.current
      const content = contentRef.current
      if (panel) panel.scrollTop = 0
      if (content) {
        content.getAnimations().forEach((animation) => animation.cancel())
        content.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: OUT })
      }
      dialogRef.current?.querySelector<HTMLElement>('.story-close')?.focus({ preventScroll: true })
      return
    }
    const dialog = dialogRef.current
    const panel = panelRef.current
    const content = contentRef.current
    const scrim = scrimRef.current
    if (!dialog || !panel || !content || !scrim) return
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    panel.scrollTop = 0
    const target = focusTarget.current ? document.getElementById(focusTarget.current) : null
    phase.current = 'opening'
    let animations: Animation[]
    if (reducedMotion() || !origin.current) {
      animations = [
        panel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' }),
        scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' }),
      ]
    } else {
      const from = transformOnto(origin.current)
      origin.current.style.visibility = 'hidden'
      animations = [
        panel.animate([{ transform: from, borderRadius: '6px' }, { transform: 'none', borderRadius: '0px' }], { duration: 520, easing: ZOOM }),
        scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' }),
        content.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 280, delay: 240, easing: OUT, fill: 'backwards' }),
      ]
    }
    running.current = animations
    Promise.all(animations.map((animation) => animation.finished)).then(() => {
      if (phase.current !== 'opening') return
      phase.current = 'open'
      running.current = []
      if (target) {
        target.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' })
        // Point at what was clicked in the room: a brief marker flash on the matching part of the story.
        target.classList.add('story-focus')
        window.setTimeout(() => target.classList.remove('story-focus'), 1800)
      }
    }, () => {})
  }, [openId])

  // Back/forward: a hash for a story opens it, leaving it closes the open one.
  useEffect(() => {
    const sync = () => {
      const hash = location.hash.slice(1)
      if (phase.current !== 'closed' && !isStory(hash)) animateClose()
      else if (phase.current === 'closed' && isStory(hash)) {
        origin.current = findOrigin(hash)
        setFocus(undefined)
        setOpenId(hash)
      }
    }
    window.addEventListener('popstate', sync)
    // A direct link to a story opens it on load.
    const initial = location.hash.slice(1)
    if (isStory(initial)) {
      history.replaceState(null, '', `#${initial}`)
      requestAnimationFrame(() => {
        origin.current = findOrigin(initial)
        setOpenId(initial)
      })
    }
    return () => window.removeEventListener('popstate', sync)
  }, [animateClose])

  const story = openId ? stories[openId] : null

  return (
    <StoryContext.Provider value={{ open, go }}>
      {children}
      <dialog
        ref={dialogRef}
        className="story"
        aria-label={story?.title}
        onCancel={(event) => {
          event.preventDefault()
          requestClose()
        }}
      >
        <div ref={scrimRef} className="story-scrim" aria-hidden="true" />
        <div ref={panelRef} className={`story-panel tone-${story?.tone ?? 'paper'}`}>
          <div ref={contentRef}>
            {/* A zero-height sticky bar, so the button stays in the corner without pushing or narrowing the page. */}
            <div className="story-close-bar">
              <button type="button" className="story-close" onClick={requestClose}>
                <Icon name="close" className="size-4" />Back to the room
              </button>
            </div>
            {story?.body(focus)}
          </div>
        </div>
      </dialog>
    </StoryContext.Provider>
  )
}
