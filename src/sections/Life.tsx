import { hobbies, job, nowReading, onRepeat, photos } from '../content'
import { Section } from '../components/ui'

export function Life() {
  return (
    <Section id="life" face="green" heading={<>A life beyond <em>the code.</em></>}>
      <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-start">
        <div>
          <h3 className="text-2xl font-bold tracking-tight [font-stretch:110%]">{job.title}</h3>
          <p className="prose-body mt-3">{job.text}</p>
        </div>
        <img src={job.photo.src} alt={job.photo.alt} loading="lazy" className="aspect-[4/5] w-full rounded-[7px] object-cover object-[center_25%]" />
      </div>

      <ul className="mt-10 grid grid-cols-3 gap-2 sm:gap-3" aria-label="Photos">
        {photos.map((photo) => (
          <li key={photo.src}>
            <figure className="m-0">
              <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-square w-full rounded-[7px] object-cover" />
              {photo.caption && <figcaption className="mt-2 text-sm leading-5 text-body-soft">{photo.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      <dl className="mt-10 grid gap-8 border-t border-plastic-line pt-8 sm:grid-cols-3">
        <div>
          <dt className="text-sm font-bold text-[var(--face-on-body)]">Also into</dt>
          <dd className="mt-2 text-[0.95rem] leading-7 text-body">{hobbies.join(', ')}</dd>
        </div>
        <div className="flex gap-4">
          {nowReading.cover && <img src={nowReading.cover.src} alt={nowReading.cover.alt} loading="lazy" className="h-20 w-auto shrink-0 rounded-[3px]" />}
          <div>
            <dt className="text-sm font-bold text-[var(--face-on-body)]">Reading</dt>
            <dd className="mt-2 text-[0.95rem] leading-6 text-body">{nowReading.title}<span className="block text-body-soft">{nowReading.author}</span></dd>
          </div>
        </div>
        <div>
          <dt className="text-sm font-bold text-[var(--face-on-body)]">On repeat</dt>
          <dd className="mt-2 text-[0.95rem] leading-6 text-body">{onRepeat.title}<span className="block text-body-soft">{onRepeat.artist}</span></dd>
        </div>
      </dl>
    </Section>
  )
}
