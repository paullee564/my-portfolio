import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { baking, cubing, job, lifting, nowReading, reading, running, trips } from '../content'
import { enter, useCountUp } from './useCountUp'

/*
 * One page per object in the room, each set on the surface it belongs to: a running track, a gym floor,
 * a granite counter, a library shelf, a competition mat, the road, a map. Each has one moment that moves.
 */

function Page({ id, className = '', children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <article aria-labelledby={`${id}-heading`} className={`relative mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-10 lg:pt-24 ${className}`}>
      {children}
    </article>
  )
}

/* ---------- Running: the shoes, on the track ---------- */

/* A race bib, pinned at the corners. The number is the distance. */
export function Bib({ small = false }: { small?: boolean }) {
  return (
    <div className={`bib ${small ? 'bib-small' : ''}`} aria-hidden={small || undefined}>
      <i /><i /><i /><i />
      <p className="bib-band">{running.race} · {running.year}</p>
      <p className="bib-number">{running.km}</p>
      <p className="bib-unit">kilometers</p>
    </div>
  )
}

const marks = [0, 5, 10, 15, 20, 25, 30, 35, 40]

export function Running() {
  const km = useCountUp(running.km, 2600, 700)
  const progress = (km / running.km) * 100
  return (
    <Page id="running">
      {/* The bend of the track, lane lines sweeping round behind everything. */}
      <svg className="track-lanes" viewBox="0 0 1000 700" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map((lane) => {
          const r = 250 + lane * 56
          return <path key={lane} d={`M -40 ${380 + r} L 620 ${380 + r} A ${r} ${r} 0 0 0 620 ${380 - r}`} />
        })}
      </svg>

      <div className="relative grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
        <div>
          <p className="enter page-kicker" style={enter(0)}>Lane 1 · Running</p>
          <h2 id="running-heading" className="section-heading enter" style={enter(1)}>Training for <em>Paris.</em></h2>
          <p className="enter mt-6 max-w-[38ch] text-xl leading-snug" style={enter(2)}>I’m training for the {running.year} {running.race}.</p>
          <dl className="stat-row enter mt-10" style={enter(3)}>
            <div><dt>Distance</dt><dd>{running.km} km</dd></div>
            <div><dt>In miles</dt><dd>{running.miles}</dd></div>
            <div><dt>Race year</dt><dd>{running.year}</dd></div>
          </dl>
        </div>
        <div className="enter flex justify-center md:justify-end" style={enter(2)}><Bib /></div>
      </div>

      {/* The course as a straight: a runner sets off from the start line, the distance counting up. */}
      <figure className="course-figure relative m-0 mt-20" aria-label={`The ${running.km} kilometer course, marked every 5 kilometers`}>
        <p className="course-readout" aria-hidden="true"><span className="tabular-nums">{km.toFixed(km >= running.km ? 3 : 1)}</span> km</p>
        <div className="course" aria-hidden="true">
          <span className="course-run" style={{ width: `${progress}%` }} />
          <span className="course-runner" style={{ left: `${progress}%` }} />
          {marks.map((mark) => (
            <span key={mark} className="course-mark" style={{ left: `${(mark / running.km) * 100}%` }}><b>{mark}</b></span>
          ))}
          <span className="course-mark course-half" style={{ left: '50%' }}><b>Half</b></span>
          <span className="course-finish" />
        </div>
      </figure>
    </Page>
  )
}

/* ---------- Lifting: the dumbbells, on the gym floor ---------- */

/* Plates per side for a weight on a 45 lb bar, heaviest first. */
function platesFor(lb: number) {
  let side = (lb - 45) / 2
  const plates: number[] = []
  for (const plate of [45, 35, 25, 10, 5, 2.5]) {
    while (side >= plate) {
      plates.push(plate)
      side -= plate
    }
  }
  return plates
}

/* A barbell loaded with real plates. Colors follow the usual bumper-plate code: 45 blue, 35 yellow, 25 green. */
export function Barbell({ lb = 295, small = false }: { lb?: number; small?: boolean }) {
  const plates = platesFor(lb)
  const side = (order: number[], from: 'left' | 'right') =>
    order.map((plate, index) => {
      const loadOrder = from === 'left' ? order.length - 1 - index : index
      return <i key={index} className={`plate plate-${String(plate).replace('.', '-')} plate-from-${from}`} style={enter(loadOrder)} />
    })
  return (
    <div className={`barbell ${small ? 'barbell-small' : ''}`} aria-hidden="true">
      <span className="sleeve" />{side([...plates].reverse(), 'left')}<span className="collar" />
      <span className="bar" />
      <span className="collar" />{side(plates, 'right')}<span className="sleeve" />
    </div>
  )
}

export function Lifting() {
  const total = lifting.lifts.reduce((sum, lift) => sum + lift.lb, 0)
  const counted = useCountUp(total, 1800, 900)
  return (
    <Page id="lifting">
      <p className="lift-watermark" aria-hidden="true">{Math.round(counted).toLocaleString('en-US')}</p>
      <p className="enter page-kicker" style={enter(0)}>Lifting</p>
      <h2 id="lifting-heading" className="section-heading enter relative max-w-[16ch]" style={enter(1)}>Lifting, <em>backed by science.</em></h2>
      <p className="enter relative mt-6 max-w-[44ch] text-xl leading-snug text-[#c9ccd2]" style={enter(2)}>{lifting.style}: {lifting.split.toLowerCase().replace(' ', '-')} sessions, {lifting.perWeek} times a week.</p>

      <ol className="relative mt-14 grid gap-5" aria-label="Best lifts">
        {lifting.lifts.map((lift, index) => (
          <li key={lift.name} className="lift enter" style={enter(3 + index)}>
            <div className="lift-label">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#9aa0a9]">{lift.name}</p>
              <p className="display mt-1 text-[clamp(2.6rem,6vw,4rem)] leading-none">{lift.lb}<span className="ml-1.5 text-[0.4em] tracking-normal text-[#9aa0a9]">lb</span></p>
            </div>
            <div className="lift-platform"><Barbell lb={lift.lb} /></div>
            <p className="lift-plates">Per side: {platesFor(lift.lb).join(' · ')}</p>
          </li>
        ))}
      </ol>
      <p className="relative mt-8 text-lg font-bold text-[#c9ccd2]"><span className="tabular-nums text-highlight">{total.toLocaleString('en-US')} lb</span> total across the big three.</p>
    </Page>
  )
}

/* ---------- Baking: the doughnuts, on the kitchen counter ---------- */

export function Baking() {
  const lead = baking.favorites[1] ?? baking.favorites[0]
  return (
    <Page id="baking">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
        <div className="index-card enter relative z-10 lg:-mr-24 lg:rotate-[-2deg]" style={enter(0)}>
          <span className="tape" aria-hidden="true" />
          <p className="page-kicker !text-[#b23a2e]">From my kitchen</p>
          <h2 id="baking-heading" className="section-heading">Out of <em>my oven.</em></h2>
          <p className="mt-5 max-w-[36ch] text-lg leading-snug">My four favorites to make, then everything else that’s come out of the oven lately.</p>
        </div>
        {lead && (
          <figure className="photo-taped enter m-0 rotate-[1.5deg]" style={enter(1)}>
            <span className="tape tape-right" aria-hidden="true" />
            <img src={lead.src} alt={lead.alt} className="aspect-[4/3] w-full object-cover" />
          </figure>
        )}
      </div>

      <h3 className="counter-label mt-20">The favorites</h3>
      <ol className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" aria-label="Favorites">
        {baking.favorites.map((item, index) => (
          <li key={item.name} className="recipe enter" style={{ ...enter(2 + index), rotate: `${[-2, 1.5, -1, 2][index] ?? 0}deg` }}>
            <span className="tape" aria-hidden="true" />
            <p className="recipe-no">Recipe No. {String(index + 1).padStart(2, '0')}</p>
            <img src={item.src} alt={item.alt} loading="lazy" className="mt-2 aspect-square w-full rounded-[2px] object-cover" />
            <p className="recipe-name">{item.name}</p>
          </li>
        ))}
      </ol>

      <h3 className="counter-label mt-20">Also out of the oven</h3>
      <ul className="mt-8 columns-2 gap-5 md:columns-3">
        {baking.more.map((item, index) => (
          <li key={item.src} className="mb-6 break-inside-avoid">
            <figure className="print m-0" style={{ rotate: `${[-1.5, 1, -0.6, 1.4, -1, 0.8][index] ?? 0}deg` }}>
              <img src={item.src} alt={item.alt} loading="lazy" className={`w-full object-cover ${index % 3 === 1 ? 'aspect-[3/4]' : 'aspect-square'}`} />
              <figcaption>{item.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Page>
  )
}

/* ---------- Reading: the book, on the shelf ---------- */

/* Each spine is dressed for its book: cloth color, type, and one small ornament. Height is a share of the shelf. */
const spineLooks: Record<string, { look: string; h: number; w: number }> = {
  'Red Rising': { look: 'redrising', h: 0.9, w: 3.9 },
  'The Will of the Many': { look: 'will', h: 0.97, w: 4.2 },
  'Why We Sleep': { look: 'sleep', h: 0.8, w: 3.5 },
  'Project Hail Mary': { look: 'hailmary', h: 0.87, w: 3.8 },
  'The Black Swan': { look: 'swan', h: 0.83, w: 3.4 },
  'Crime and Punishment': { look: 'crime', h: 0.95, w: 4.7 },
}

function Spine({ title, author }: { title: string; author: string }) {
  const look = spineLooks[title] ?? { look: 'plain', h: 0.85, w: 3.6 }
  return (
    <span className={`spine spine-${look.look}`} style={{ '--h': look.h, '--w': `${look.w}rem` } as CSSProperties} aria-hidden="true">
      <span className="spine-band" />
      <span className="spine-title">{title}</span>
      <span className="spine-mark" />
      <span className="spine-author">{author.split(' ').at(-1)}</span>
      <span className="spine-band" />
    </span>
  )
}

export function Reading() {
  return (
    <Page id="reading">
      <p className="enter page-kicker" style={enter(0)}>Reading</p>
      <h2 id="reading-heading" className="section-heading enter" style={enter(1)}>On the <em>shelf.</em></h2>
      <p className="enter mt-5 max-w-[40ch] text-lg leading-snug text-[#d8ccb4]" style={enter(2)}>What I’m reading now, my favorite series, and a few more I’ve read.</p>

      {/* The bookcase: what I’m reading face-out beside the favorites, then the rest. On wide screens the two shelves meet as one. */}
      <div className="bookcase enter mt-14" style={enter(3)}>
        <div className="shelf">
          <div className="shelf-row">
            {nowReading.cover && (
              <figure className="book-face m-0">
                <img src={nowReading.cover.src} alt={nowReading.cover.alt} />
                <figcaption className="bookmark">Now reading</figcaption>
              </figure>
            )}
            {reading.favorites.map((book) => <Spine key={book.series} title={book.series} author={book.author} />)}
          </div>
          <div className="shelf-plank" aria-hidden="true" />
        </div>
        <div className="shelf">
          <div className="shelf-row">
            {reading.alsoOnShelf.map((book) => <Spine key={book.title} title={book.title} author={book.author} />)}
            <span className="bookend" aria-hidden="true" />
          </div>
          <div className="shelf-plank" aria-hidden="true" />
        </div>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        <section className="plaque enter" style={enter(4)} aria-labelledby="now-reading">
          <h3 id="now-reading" className="plaque-label">Now reading</h3>
          <p className="display mt-3 text-[clamp(1.7rem,3vw,2.3rem)] leading-[0.98]">{nowReading.title}</p>
          <p className="mt-2 text-lg text-[#d8ccb4]">{nowReading.author}</p>
        </section>
        <section className="plaque enter" style={enter(5)} aria-labelledby="favorite-series">
          <h3 id="favorite-series" className="plaque-label">Favorite series</h3>
          <ul className="mt-3 grid gap-3">
            {reading.favorites.map((book) => (
              <li key={book.series}>
                <p className="text-xl font-extrabold leading-tight tracking-tight [font-stretch:110%]">{book.series}</p>
                <p className="text-[#d8ccb4]">{book.author}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="plaque enter" style={enter(6)} aria-labelledby="also-read">
          <h3 id="also-read" className="plaque-label">Also on the shelf</h3>
          <ul className="mt-3 grid gap-2">
            {reading.alsoOnShelf.map((book) => (
              <li key={book.title}>
                <p className="font-extrabold leading-tight">{book.title}</p>
                <p className="text-sm text-[#d8ccb4]">{book.author}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Page>
  )
}

/* ---------- Cubing: the Rubik's cube, on a competition mat ---------- */

const Y = '#ffd500'
const solved = Array<string>(9).fill(Y)
/* What the top face looks like after each step, so the four stages read left to right. */
const faces = [
  ['#2a2e36', Y, '#2a2e36', Y, Y, Y, '#2a2e36', Y, '#2a2e36'],
  ['#ff5800', Y, '#0046ad', Y, Y, '#009b48', Y, '#c41e3a', Y],
  solved,
  solved,
]

export function CubeFace({ colors = solved, small = false }: { colors?: string[]; small?: boolean }) {
  return (
    <div className={`cube-face ${small ? 'cube-face-small' : ''}`} aria-hidden="true">
      {colors.map((color, index) => <i key={index} style={{ background: color }} />)}
    </div>
  )
}

/* A solved cube in CSS 3D, turning slowly. */
function Cube3D() {
  const sides: [string, string][] = [['front', '#009b48'], ['back', '#0046ad'], ['right', '#c41e3a'], ['left', '#ff5800'], ['top', '#f6f6f1'], ['bottom', Y]]
  return (
    <div className="cube3d-stage" aria-hidden="true">
      <div className="cube3d">
        {sides.map(([side, color]) => (
          <div key={side} className={`cube3d-face cube3d-${side}`}>
            {Array.from({ length: 9 }, (_, index) => <i key={index} style={{ background: color }} />)}
          </div>
        ))}
      </div>
    </div>
  )
}

/* A stackmat-style timer to race: start, stop, and see how close you got to the personal best. */
function RaceTimer() {
  const [state, setState] = useState<'idle' | 'running' | 'done'>('idle')
  const [ms, setMs] = useState(0)
  const startedAt = useRef(0)
  const frame = useRef(0)
  const tick = useCallback(function step() {
    setMs(performance.now() - startedAt.current)
    frame.current = requestAnimationFrame(step)
  }, [])
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  const press = () => {
    if (state === 'running') {
      cancelAnimationFrame(frame.current)
      setMs(performance.now() - startedAt.current)
      setState('done')
      return
    }
    startedAt.current = performance.now()
    setMs(0)
    setState('running')
    frame.current = requestAnimationFrame(tick)
  }
  const seconds = ms / 1000
  const diff = seconds - cubing.best
  const verdict = diff < 0 ? `Faster than my ${cubing.best}. Nice.` : `${diff.toFixed(2)} s slower than my best.`
  return (
    <div className="stackmat">
      <p className="stackmat-screen tabular-nums">{seconds.toFixed(2)}</p>
      <button type="button" className="stackmat-pad" onClick={press} aria-pressed={state === 'running'}>
        {state === 'running' ? 'Stop' : state === 'done' ? 'Try again' : 'Start the timer'}
      </button>
      <p className="mt-3 min-h-6 text-center text-sm text-[#c9ced8]" aria-live="polite">{state === 'done' ? verdict : state === 'running' ? 'Go! Press again to stop.' : `Can you beat ${cubing.best}?`}</p>
    </div>
  )
}

export function Cubing() {
  return (
    <Page id="cubing">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div>
          <p className="enter page-kicker" style={enter(0)}>Speedcubing · 3×3</p>
          <h2 id="cubing-heading" className="section-heading enter" style={enter(1)}>Solved in <em>{cubing.best} seconds.</em></h2>
          <p className="enter mt-6 max-w-[38ch] text-xl leading-snug text-[#c9ced8]" style={enter(2)}>My personal best on a 3×3, using {cubing.method}.</p>
        </div>
        <div className="enter flex flex-col items-center gap-10 sm:flex-row" style={enter(2)}>
          <Cube3D />
          <RaceTimer />
        </div>
      </div>

      <h3 className="mt-20 text-sm font-bold uppercase tracking-[0.14em] text-[#8b93a1]">{cubing.method}, step by step</h3>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cubing.steps.map((step, index) => (
          <li key={step.name} className="step enter" style={enter(4 + index)}>
            <CubeFace colors={faces[index]} small />
            <p className="mt-5 font-mono text-sm text-[#8b93a1]">{String(index + 1).padStart(2, '0')}</p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight [font-stretch:110%]">{step.name}</p>
            <p className="mt-2 leading-snug text-[#c9ced8]">{step.note}</p>
          </li>
        ))}
      </ol>
    </Page>
  )
}

/* ---------- The bus: on the road ---------- */

function BusIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
      <rect x="4" y="3" width="16" height="15" rx="3" fill="currentColor" />
      <rect x="6" y="6" width="12" height="5" rx="1" fill="#fff" />
      <circle cx="8" cy="15" r="1.3" fill="#fff" /><circle cx="16" cy="15" r="1.3" fill="#fff" />
      <rect x="6" y="18" width="3" height="3" rx="1" fill="currentColor" /><rect x="15" y="18" width="3" height="3" rx="1" fill="currentColor" />
    </svg>
  )
}

export function Bus() {
  const signs: [string, string][] = [['License', 'Commercial'], ['Driving', job.tenure], ['Employer', 'UTS']]
  return (
    <Page id="bus">
      <div className="led-sign enter" style={enter(0)}>
        <span className="led-route">UTS</span>
        <h2 id="bus-heading" className="led-text">Driving for UTS</h2>
      </div>

      <div className="mt-14 grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-16">
        <figure className="bus-window enter m-0" style={enter(1)}>
          <img src={job.photo.src} alt={job.photo.alt} className="aspect-[4/5] w-full object-cover object-[50%_25%]" />
        </figure>
        <div>
          <p className="enter max-w-[44ch] text-lg leading-8 text-[#e6e3dc]" style={enter(2)}>{job.text}</p>
          <p className="speech enter mt-8" style={enter(3)}>{job.why}</p>
        </div>
      </div>

      {/* The facts on bus-stop signs. */}
      <dl className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
        {signs.map(([label, value], index) => (
          <div key={label} className="stop enter" style={enter(4 + index)}>
            <div className="stop-sign">
              <BusIcon />
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
            <span className="stop-pole" aria-hidden="true" />
          </div>
        ))}
      </dl>
    </Page>
  )
}

/* ---------- Road trips: on the map ---------- */

export function Trips() {
  const [lead, ...rest] = trips.photos
  const tilts = [-3, 2.5, -1.5]
  return (
    <Page id="trips">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end">
        {lead && (
          <figure className="postcard enter m-0 rotate-[-2deg]" style={enter(0)}>
            <img src={lead.src} alt={lead.alt} className="aspect-[4/5] w-full object-cover object-[50%_35%]" />
            <span className="stamp" aria-hidden="true" />
            <span className="postmark" aria-hidden="true">Road trip</span>
          </figure>
        )}
        <div className="lg:pb-10">
          <p className="enter page-kicker" style={enter(1)}>Road trips</p>
          <h2 id="trips-heading" className="section-heading enter" style={enter(2)}>Out on <em>the road.</em></h2>
          <p className="enter mt-6 max-w-[34ch] text-xl leading-snug" style={enter(3)}>{trips.title}: {trips.text.charAt(0).toLowerCase() + trips.text.slice(1)}</p>
          <ul className="enter mt-8 flex flex-wrap gap-3" style={enter(4)}>
            <li className="trip-tag">Canada</li>
            <li className="trip-tag">West Coast</li>
          </ul>
        </div>
      </div>

      {/* The rest of the photos as postcards, joined by the route. */}
      <div className="relative mt-16">
        <svg className="route" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 60 340 C 220 80, 360 380, 520 200 S 820 40, 960 120" pathLength={1} />
        </svg>
        <ul className="relative grid gap-10 sm:grid-cols-3">
          {rest.map((photo, index) => (
            <li key={photo.src} className="enter" style={enter(5 + index)}>
              <figure className="postcard m-0" style={{ rotate: `${tilts[index] ?? 0}deg`, marginTop: `${[0, 3, 1][index] ?? 0}rem` }}>
                <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <span className="stamp" aria-hidden="true" style={{ '--stamp': ['#2f6b8a', '#b5492f', '#3b6d4a'][index] } as CSSProperties} />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  )
}
