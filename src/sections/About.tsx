import { facts, profile, stackGroups } from '../content'
import { enter } from './useCountUp'

/* The framed photo, opened up: the picture hangs on the room's sage wall under a picture light, with gallery labels for the facts. */
export function About() {
  const photo = profile.heroPhoto
  return (
    <article aria-labelledby="about-heading">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-20 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-20 lg:pt-24">
        <figure className="hung enter m-0" style={enter(0)}>
          <span className="picture-light" aria-hidden="true" />
          <div className="frame">
            <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} className="aspect-[4/5] w-full object-cover object-[50%_25%]" />
          </div>
        </figure>

        <div className="min-w-0">
          <p className="enter page-kicker" style={enter(1)}>About</p>
          <h2 id="about-heading" className="section-heading enter" style={enter(2)}>Curious about how complex systems work, and how to make them <em>better for people.</em></h2>
          <p className="enter mt-8 max-w-[38ch] text-pretty text-xl leading-snug sm:text-2xl" style={enter(3)}>{profile.intro}</p>
          <p className="enter mt-5 max-w-[52ch] text-[1.05rem] leading-7 text-ink/80" style={enter(4)}>{profile.about}</p>
        </div>
      </div>

      {/* Below the rail: dark panelling, with the facts as gallery labels and the stack set in cream. */}
      <div className="wainscot">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-10">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {facts.map((fact, index) => (
              <div key={fact.label} className="gallery-label enter" style={enter(5 + index)}>
                <dt className="sr-only">{fact.label}</dt>
                <dd className="text-[clamp(2rem,4vw,2.8rem)] font-extrabold leading-none tabular-nums tracking-tight [font-stretch:118%]">{fact.value}</dd>
                <dd className="mt-2 text-sm leading-5 text-ink-soft">{fact.label}</dd>
              </div>
            ))}
          </dl>

          <dl className="mt-14 grid gap-8 md:grid-cols-3">
            {stackGroups.map((group) => (
              <div key={group.name}>
                <dt className="text-sm font-bold uppercase tracking-[0.14em] text-[#c9d3c4]">{group.name}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => <span key={item} className="stack-chip">{item}</span>)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  )
}
