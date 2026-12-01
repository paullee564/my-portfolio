import { education, profile, roles } from '../content'
import { enter } from './useCountUp'

const pins = ['#d0233f', '#0b5bc9', '#e3b324', '#2f8f4e']

/* The badge, opened up: everything pinned to the cork board. The badge hangs on its lanyard, each result is an index card. */
export function Experience() {
  const [lead, ...others] = roles
  if (!lead) return null

  return (
    <article aria-labelledby="experience-heading">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-20 sm:px-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-16 lg:pt-24">
      <div className="lg:sticky lg:top-0 lg:self-start">
        <div className="lanyard enter" style={enter(0)}>
          <span className="lanyard-strap" aria-hidden="true" />
          <div className="id-badge paper-shadow mx-auto max-w-[19rem] rotate-[-3deg]">
            <span className="badge-slot" aria-hidden="true" />
            <img src={profile.heroPhoto.src} alt="" className="aspect-square w-full rounded-[3px] object-cover object-[50%_18%]" />
            <p className="mt-4 text-2xl font-extrabold leading-tight tracking-tight [font-stretch:115%]">{profile.name}</p>
            <p className="mt-1 font-semibold">{lead.title}</p>
            <p className="text-sm text-ink-soft">{lead.company}{lead.companyNote && ` · ${lead.companyNote}`}</p>
            <p className="mt-4 border-t border-rule pt-3 text-sm font-semibold tabular-nums">{lead.period}</p>
          </div>
        </div>
      </div>

      <div className="min-w-0">
        <div className="pinned-paper enter max-w-[40rem] rotate-[-0.6deg]" style={enter(1)}>
          <i className="pin" style={{ background: pins[0] }} aria-hidden="true" />
          <h2 id="experience-heading" className="section-heading">Where I&apos;ve <em>shipped.</em></h2>
          <p className="mt-5 text-lg leading-snug">{lead.summary}</p>
        </div>

        {lead.results && (
          <dl id="results" className="mt-10 grid gap-6 sm:grid-cols-2">
            {lead.results.map((result, index) => (
              <div key={result.label} className="result-card enter" style={{ ...enter(2 + index), rotate: `${[1.2, -1.5, -0.8, 1.6][index] ?? 0}deg` }}>
                <i className="pin" style={{ background: pins[(index + 1) % pins.length] }} aria-hidden="true" />
                <dt className="sr-only">{result.label}</dt>
                <dd className="text-[clamp(2.6rem,5vw,3.6rem)] font-extrabold leading-none tabular-nums tracking-tight text-ink-label [font-stretch:118%]">{result.value}</dd>
                <dd className="mt-3 max-w-[30ch] text-[0.95rem] leading-6 text-ink-soft">{result.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="pinned-paper enter mt-12 rotate-[0.5deg]" style={enter(7)}>
          <i className="pin" style={{ background: pins[3] }} aria-hidden="true" />
          <h3 className="text-lg font-bold">Also</h3>
          <ul className="mt-3 divide-y divide-rule">
            {others.map((role) => (
              <li key={`${role.company}-${role.title}`} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
                <div>
                  <p className="font-bold">{role.title} · {role.company}</p>
                  <p className="mt-1 text-[0.95rem] leading-7 text-ink-soft">{role.summary}</p>
                </div>
                <p className="text-sm font-semibold tabular-nums text-ink-soft">{role.period}</p>
              </li>
            ))}
            <li className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
              <div>
                <p className="font-bold">{education.school}</p>
                <p className="text-sm font-semibold text-ink-soft">{education.degree}</p>
                <p className="mt-1 text-[0.95rem] leading-7 text-ink-soft">{education.summary}</p>
              </div>
              <p className="text-sm font-semibold tabular-nums text-ink-soft">{education.period}</p>
            </li>
          </ul>
        </div>
      </div>
      </div>
    </article>
  )
}
