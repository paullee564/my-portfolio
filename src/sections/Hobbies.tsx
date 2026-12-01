import type { ReactNode } from 'react'
import { baking, cubing, job, lifting, nowReading, reading, running, trips } from '../content'

/* One page per object in the room. Each is dressed as the thing it came from: a race bib, a recipe box, a shelf, a timer. */

function Page({ id, children }: { id: string; children: ReactNode }) {
  return (
    <article aria-labelledby={`${id}-heading`} className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-10 lg:pt-24">
      {children}
    </article>
  )
}

/* ---------- Running: the shoes ---------- */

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
  return (
    <Page id="running">
      <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
        <div>
          <h2 id="running-heading" className="section-heading">Training for <em>Paris.</em></h2>
          <p className="mt-6 max-w-[38ch] text-xl leading-snug">I’m training for the {running.year} {running.race}.</p>
          <dl className="stat-row mt-10">
            <div><dt>Distance</dt><dd>{running.km} km</dd></div>
            <div><dt>In miles</dt><dd>{running.miles}</dd></div>
            <div><dt>Race year</dt><dd>{running.year}</dd></div>
          </dl>
        </div>
        <div className="flex justify-center md:justify-end"><Bib /></div>
      </div>

      <figure className="m-0 mt-20" aria-label={`The ${running.km} kilometer course, marked every 5 kilometers`}>
        <div className="course" aria-hidden="true">
          {marks.map((km) => (
            <span key={km} className="course-mark" style={{ left: `${(km / running.km) * 100}%` }}><b>{km}</b></span>
          ))}
          <span className="course-mark course-half" style={{ left: `${(running.km / 2 / running.km) * 100}%` }}><b>Half</b></span>
          <span className="course-mark course-finish" style={{ left: '100%' }}><b>Finish</b></span>
        </div>
        <figcaption className="mt-12 text-sm font-semibold text-ink-soft">Every 5 km from the start line to the finish.</figcaption>
      </figure>
    </Page>
  )
}

/* ---------- Lifting: the dumbbells ---------- */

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
  const side = (order: number[]) => order.map((plate, index) => <i key={index} className={`plate plate-${String(plate).replace('.', '-')}`} />)
  return (
    <div className={`barbell ${small ? 'barbell-small' : ''}`} aria-hidden="true">
      <span className="sleeve" />{side([...plates].reverse())}<span className="collar" />
      <span className="bar" />
      <span className="collar" />{side(plates)}<span className="sleeve" />
    </div>
  )
}

export function Lifting() {
  const total = lifting.lifts.reduce((sum, lift) => sum + lift.lb, 0)
  return (
    <Page id="lifting">
      <h2 id="lifting-heading" className="section-heading max-w-[16ch]">Lifting, <em>backed by science.</em></h2>
      <p className="mt-6 max-w-[44ch] text-xl leading-snug text-[#c9ccd2]">{lifting.style}: {lifting.split.toLowerCase().replace(' ', '-')} sessions, {lifting.perWeek} times a week.</p>

      <ol className="mt-16 grid gap-4" aria-label="Best lifts">
        {lifting.lifts.map((lift) => (
          <li key={lift.name} className="lift">
            <div className="lift-label">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#9aa0a9]">{lift.name}</p>
              <p className="display mt-1 text-[clamp(2.6rem,6vw,4rem)] leading-none">{lift.lb}<span className="ml-1.5 text-[0.4em] tracking-normal text-[#9aa0a9]">lb</span></p>
            </div>
            <Barbell lb={lift.lb} />
            <p className="lift-plates">Per side: {platesFor(lift.lb).join(' · ')}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-lg font-bold text-[#c9ccd2]">{total.toLocaleString('en-US')} lb total across the big three.</p>
    </Page>
  )
}

/* ---------- Baking: the plate of doughnuts ---------- */

export function Baking() {
  return (
    <Page id="baking">
      <h2 id="baking-heading" className="section-heading">Out of <em>my oven.</em></h2>
      <p className="mt-6 max-w-[44ch] text-xl leading-snug">My four favorites to make, then everything else that’s come out of the oven lately.</p>

      <ol className="mt-12 grid gap-6 sm:grid-cols-2" aria-label="Favorites">
        {baking.favorites.map((item, index) => (
          <li key={item.name} className="recipe">
            <img src={item.src} alt={item.alt} loading="lazy" className="aspect-[4/3] w-full rounded-[3px] object-cover" />
            <p className="recipe-name"><span>{String(index + 1).padStart(2, '0')}</span>{item.name}</p>
          </li>
        ))}
      </ol>

      <h3 className="mt-20 text-xl font-bold">Also out of the oven</h3>
      <ul className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3">
        {baking.more.map((item, index) => (
          <li key={item.src}>
            <figure className="print m-0" style={{ rotate: `${[-1.5, 1, -0.6, 1.4, -1, 0.8][index] ?? 0}deg` }}>
              <img src={item.src} alt={item.alt} loading="lazy" className="aspect-square w-full object-cover" />
              <figcaption>{item.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Page>
  )
}

/* ---------- Reading: the book on the shelf ---------- */

const covers = ['cover-red', 'cover-night']

export function Reading() {
  return (
    <Page id="reading">
      <h2 id="reading-heading" className="section-heading">On the <em>shelf.</em></h2>

      <section className="mt-12 grid gap-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-end" aria-labelledby="now-reading">
        {nowReading.cover && <img src={nowReading.cover.src} alt={nowReading.cover.alt} className="w-44 rounded-[2px] shadow-[0_24px_40px_-16px_rgb(0_0_0/.55)] sm:w-56" />}
        <div>
          <h3 id="now-reading" className="text-sm font-bold uppercase tracking-[0.12em] text-ink-label">Now reading</h3>
          <p className="display mt-3 text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95]">{nowReading.title}</p>
          <p className="mt-3 text-lg text-ink-soft">{nowReading.author}</p>
        </div>
      </section>

      <section className="mt-20" aria-labelledby="favorite-series">
        <h3 id="favorite-series" className="text-sm font-bold uppercase tracking-[0.12em] text-ink-label">Favorite series</h3>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {reading.favorites.map((book, index) => (
            <li key={book.series} className={`type-cover ${covers[index] ?? ''}`}>
              <p className="type-cover-title">{book.series}</p>
              <p className="type-cover-author">{book.author}</p>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  )
}

/* ---------- Cubing: the Rubik's cube ---------- */

const solved = ['#ffd500', '#ffd500', '#ffd500', '#ffd500', '#ffd500', '#ffd500', '#ffd500', '#ffd500', '#ffd500']
/* What the top face looks like after each step, so the four stages read left to right. */
const faces = [
  ['#2a2e36', '#ffd500', '#2a2e36', '#ffd500', '#ffd500', '#ffd500', '#2a2e36', '#ffd500', '#2a2e36'],
  ['#ff5800', '#ffd500', '#0046ad', '#ffd500', '#ffd500', '#009b48', '#ffd500', '#b71234', '#ffd500'],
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

export function Cubing() {
  return (
    <Page id="cubing">
      <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div>
          <h2 id="cubing-heading" className="section-heading">Solved in <em>{cubing.best} seconds.</em></h2>
          <p className="mt-6 max-w-[38ch] text-xl leading-snug text-[#c9ced8]">My personal best on a 3×3, using {cubing.method}.</p>
        </div>
        <p className="timer">
          <span className="timer-label">PB</span>
          <span className="timer-digits">{cubing.best}<span className="sr-only"> seconds</span></span>
        </p>
      </div>

      <h3 className="mt-20 text-sm font-bold uppercase tracking-[0.12em] text-[#8b93a1]">{cubing.method}, step by step</h3>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cubing.steps.map((step, index) => (
          <li key={step.name} className="step">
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

/* ---------- The bus: the model bus and the photo on the cork board ---------- */

export function Bus() {
  return (
    <Page id="bus">
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-16">
        <figure className="print m-0 rotate-[-1.5deg]">
          <img src={job.photo.src} alt={job.photo.alt} className="aspect-[4/5] w-full object-cover object-[50%_25%]" />
        </figure>
        <div>
          <h2 id="bus-heading" className="section-heading">Driving <em>for UTS.</em></h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-8">{job.text}</p>
          <p className="mt-8 max-w-[34ch] border-l-4 border-ink pl-5 text-2xl font-bold leading-snug">{job.why}</p>
          <dl className="stat-row mt-10">
            <div><dt>License</dt><dd>Commercial</dd></div>
            <div><dt>Driving</dt><dd>{job.tenure}</dd></div>
            <div><dt>Employer</dt><dd>UTS</dd></div>
          </dl>
        </div>
      </div>
    </Page>
  )
}

/* ---------- Road trips: the framed photos ---------- */

export function Trips() {
  const [lead, ...rest] = trips.photos
  return (
    <Page id="trips">
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
        <div className="md:sticky md:top-24 md:self-start">
          <h2 id="trips-heading" className="section-heading">Out on <em>the road.</em></h2>
          <p className="mt-6 max-w-[34ch] text-xl leading-snug text-wood-text-soft">{trips.title}: {trips.text.charAt(0).toLowerCase() + trips.text.slice(1)}</p>
          {lead && (
            <figure className="print m-0 mt-12 rotate-[1.5deg]">
              <img src={lead.src} alt={lead.alt} className="aspect-[3/4] w-full object-cover" />
            </figure>
          )}
        </div>
        <ul className="grid gap-10 md:pt-24">
          {rest.map((photo, index) => (
            <li key={photo.src}>
              <figure className="print m-0" style={{ rotate: `${[-1.8, 1.2, -0.8][index] ?? 0}deg` }}>
                <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  )
}
