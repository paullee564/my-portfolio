import { facts, profile, stackGroups } from '../content'

/* The framed photo, opened up: a profile page with the picture large beside the words. */
export function About() {
  const photo = profile.heroPhoto
  return (
    <article aria-labelledby="about-heading" className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-20 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 lg:pt-24">
      <figure className="m-0 lg:sticky lg:top-24 lg:self-start">
        <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} className="paper-shadow aspect-[4/5] w-full rounded-[3px] object-cover object-[50%_25%]" />
      </figure>

      <div className="min-w-0">
        <h2 id="about-heading" className="section-heading">Curious about how complex systems work, and how to make them <em>better for people.</em></h2>
        <p className="mt-8 max-w-[38ch] text-pretty text-xl leading-snug sm:text-2xl">{profile.intro}</p>
        <p className="prose-body mt-5">{profile.about}</p>

        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-rule py-6 sm:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="sr-only">{fact.label}</dt>
              <dd className="text-3xl font-extrabold tabular-nums tracking-tight [font-stretch:118%]">{fact.value}</dd>
              <dd className="mt-1 text-sm leading-5 text-ink-soft">{fact.label}</dd>
            </div>
          ))}
        </dl>

        <dl className="mt-8 grid gap-6">
          {stackGroups.map((group) => (
            <div key={group.name} className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <dt className="text-sm font-bold text-ink-label">{group.name}</dt>
              <dd className="text-[0.95rem] leading-7">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}
