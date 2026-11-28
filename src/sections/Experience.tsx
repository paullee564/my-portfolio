import { education, profile, roles } from '../content'

/* The badge, opened up: the ID card itself beside the record of what the internship shipped. */
export function Experience() {
  const [lead, ...others] = roles
  if (!lead) return null

  return (
    <article aria-labelledby="experience-heading" className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-20 sm:px-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16 lg:pt-24">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="id-badge paper-shadow mx-auto max-w-[20rem] rotate-[-2deg]">
          <span className="badge-slot" aria-hidden="true" />
          <img src={profile.heroPhoto.src} alt="" className="aspect-square w-full rounded-[3px] object-cover object-[50%_18%]" />
          <p className="mt-4 text-2xl font-extrabold leading-tight tracking-tight [font-stretch:115%]">{profile.name}</p>
          <p className="mt-1 font-semibold">{lead.title}</p>
          <p className="text-sm text-ink-soft">{lead.company}{lead.companyNote && ` · ${lead.companyNote}`}</p>
          <p className="mt-4 border-t border-rule pt-3 text-sm font-semibold tabular-nums">{lead.period}</p>
        </div>
      </div>

      <div className="min-w-0">
        <h2 id="experience-heading" className="section-heading">Where I&apos;ve <em>shipped.</em></h2>
        <p className="prose-body mt-6 text-lg">{lead.summary}</p>

        {lead.results && (
          <dl id="results" className="mt-10 grid gap-px overflow-hidden rounded-[6px] bg-rule sm:grid-cols-2">
            {lead.results.map((result) => (
              <div key={result.label} className="bg-card p-6">
                <dt className="sr-only">{result.label}</dt>
                <dd className="text-[clamp(2.6rem,5vw,3.6rem)] font-extrabold leading-none tabular-nums tracking-tight text-ink-label [font-stretch:118%]">{result.value}</dd>
                <dd className="mt-3 max-w-[30ch] text-[0.95rem] leading-6 text-ink-soft">{result.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <h3 className="mt-14 text-lg font-bold">Also</h3>
        <ul className="mt-4 divide-y divide-rule border-y border-rule">
          {others.map((role) => (
            <li key={`${role.company}-${role.title}`} className="grid gap-1 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
              <div>
                <p className="font-bold">{role.title} · {role.company}</p>
                <p className="mt-1 text-[0.95rem] leading-7 text-ink-soft">{role.summary}</p>
              </div>
              <p className="text-sm font-semibold tabular-nums text-ink-soft">{role.period}</p>
            </li>
          ))}
          <li className="grid gap-1 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
            <div>
              <p className="font-bold">{education.school}</p>
              <p className="text-sm font-semibold text-ink-soft">{education.degree}</p>
              <p className="mt-1 text-[0.95rem] leading-7 text-ink-soft">{education.summary}</p>
            </div>
            <p className="text-sm font-semibold tabular-nums text-ink-soft">{education.period}</p>
          </li>
        </ul>
      </div>
    </article>
  )
}
