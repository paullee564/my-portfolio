import type { ReactNode } from 'react'
import { baking, comingSoon, cubing, job, lifting, nowReading, onRepeat, running, trips } from '../content'
import { useStory, type StoryId } from '../components/storyContext'
import { Barbell, Bib, CubeFace } from './Hobbies'

/* The album's contents page: one tile per thing in the room, each opening its own page in place. */
const tiles: { id: StoryId; title: string; line: string; art: ReactNode; soon?: boolean }[] = [
  { id: 'running', title: 'Running', line: `Training for the ${running.year} ${running.race}`, art: <Bib small /> },
  { id: 'baking', title: 'Baking', line: 'Pizza, doughnuts, cheesecake and more', art: baking.favorites[1] && <img src={baking.favorites[1].src} alt="" loading="lazy" /> },
  { id: 'bus', title: 'Driving for UTS', line: 'My part-time job, behind the wheel of a transit bus', art: <img src={job.photo.src} alt="" loading="lazy" className="object-[50%_25%]" /> },
  { id: 'cubing', title: 'Cubing', line: `${cubing.best} second personal best`, art: <CubeFace small /> },
  { id: 'trips', title: 'Road trips', line: trips.text, art: trips.photos[0] && <img src={trips.photos[0].src} alt="" loading="lazy" className="object-[50%_75%]" /> },
  { id: 'reading', title: 'Reading', line: `Now: ${nowReading.title.split(':')[0]}`, art: nowReading.cover && <img src={nowReading.cover.src} alt="" loading="lazy" className="object-contain p-4" /> },
  { id: 'lifting', title: 'Lifting', line: lifting.lifts.map((lift) => `${lift.lb}`).join(' / ') + ' lb: bench, squat, deadlift', art: <Barbell small /> },
  { id: 'abroad', title: comingSoon.abroad.title, line: 'A passport page waiting for its stamps', art: <span className="mini-stamp">Soon</span>, soon: true },
  { id: 'photo', title: comingSoon.photo.title, line: 'Photos and edits, still developing', art: <span className="mini-viewfinder" />, soon: true },
]

export function Life() {
  const { go } = useStory()
  return (
    <article aria-labelledby="life-heading" className="mx-auto max-w-6xl px-5 pb-20 pt-20 text-wood-text sm:px-10 lg:pt-24">
      <h2 id="life-heading" className="section-heading">A life beyond <em>the code.</em></h2>
      <p className="mt-6 max-w-[40ch] text-xl leading-snug text-wood-text-soft">Everything in the room that isn’t a project. Pick one.</p>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((tile, index) => (
          <li key={tile.id} className={index === 0 || tile.soon ? 'life-wide sm:col-span-2' : undefined}>
            <button type="button" className="life-tile" onClick={() => go(tile.id)}>
              <span className="life-tile-art">{tile.soon && <span className="soon-chip">Coming soon</span>}{tile.art}</span>
              <span className="mt-4 block text-xl font-extrabold tracking-tight [font-stretch:110%]">{tile.title}</span>
              <span className="mt-1 block text-wood-text-soft">{tile.line}</span>
            </button>
          </li>
        ))}
      </ul>

      <section className="mt-16 flex items-center gap-6" aria-labelledby="on-repeat">
        <span className="record shrink-0" aria-hidden="true" />
        <div>
          <h3 id="on-repeat" className="text-sm font-bold text-wood-text-soft">On repeat</h3>
          <p className="mt-2 text-2xl font-bold leading-tight">{onRepeat.title}</p>
          <p className="mt-1 text-wood-text-soft">{onRepeat.artist}</p>
        </div>
      </section>
    </article>
  )
}
