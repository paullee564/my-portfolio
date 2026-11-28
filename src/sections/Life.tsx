import { hobbies, job, nowReading, onRepeat, photos } from '../content'

/* Things in the room open straight to their part of this page. */
const hobbyIds: Record<string, string> = { Running: 'running', Bodybuilding: 'lifting', 'Rubik’s cube': 'rubik' }

/* The photos and keepsakes, opened up: an album page of prints, the bus story, and what else fills the room. */
export function Life() {
  const [baking, ...outdoors] = photos
  const tilts = [-2.5, 1.8, -1.2]
  return (
    <article aria-labelledby="life-heading" className="mx-auto max-w-6xl px-5 pb-20 pt-20 text-wood-text sm:px-10 lg:pt-24">
      <h2 id="life-heading" className="section-heading">A life beyond <em>the code.</em></h2>

      <section id="bus" className="mt-12 grid scroll-mt-24 gap-8 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-center md:gap-14">
        <figure className="print m-0 rotate-[-1.5deg]">
          <img src={job.photo.src} alt={job.photo.alt} className="aspect-[4/3] w-full object-cover object-[50%_25%]" />
          <figcaption>Behind the wheel for University Transit Service</figcaption>
        </figure>
        <div>
          <h3 className="text-3xl font-extrabold tracking-tight [font-stretch:115%]">{job.title}</h3>
          <p className="mt-4 max-w-[46ch] text-lg leading-8 text-wood-text-soft">{job.text}</p>
        </div>
      </section>

      <ul id="photos" className="mt-20 grid scroll-mt-24 gap-8 sm:grid-cols-3" aria-label="Photos">
        {[baking, ...outdoors].filter((photo) => photo !== undefined).map((photo, index) => (
          <li key={photo.src} id={index === 0 ? 'baking' : undefined} className="scroll-mt-24">
            <figure className="print m-0" style={{ rotate: `${tilts[index] ?? 0}deg` }}>
              <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-square w-full object-cover" />
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      <section id="hobbies" className="mt-20 scroll-mt-24">
        <h3 className="text-xl font-bold">Also into</h3>
        <ul className="mt-5 flex flex-wrap gap-3">
          {hobbies.map((hobby) => (
            <li key={hobby} id={hobbyIds[hobby]} className="hobby-tag scroll-mt-24">{hobby}</li>
          ))}
        </ul>
      </section>

      <section className="mt-16 grid gap-10 sm:grid-cols-2">
        <div id="reading" className="flex scroll-mt-24 items-center gap-6">
          {nowReading.cover && <img src={nowReading.cover.src} alt={nowReading.cover.alt} loading="lazy" className="w-28 shrink-0 rounded-[2px] shadow-[0_14px_24px_-10px_rgb(0_0_0/.8)]" />}
          <div>
            <h3 className="text-sm font-bold text-wood-text-soft">Now reading</h3>
            <p className="mt-2 text-2xl font-bold leading-tight">{nowReading.title}</p>
            <p className="mt-1 text-wood-text-soft">{nowReading.author}</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <span className="record shrink-0" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-wood-text-soft">On repeat</h3>
            <p className="mt-2 text-2xl font-bold leading-tight">{onRepeat.title}</p>
            <p className="mt-1 text-wood-text-soft">{onRepeat.artist}</p>
          </div>
        </div>
      </section>
    </article>
  )
}
