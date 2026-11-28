import { education, roles } from '../content'
import { Section } from '../components/ui'

export function Experience() {
  const [lead, ...others] = roles

  return (
    <Section id="experience" face="orange" heading={<>Where I&apos;ve <em>shipped.</em></>}>
      {lead && (
        <article>
          <h3 className="text-2xl font-bold tracking-tight [font-stretch:110%]">{lead.title}</h3>
          <p className="mt-1 text-base font-semibold text-body">
            {lead.company}{lead.companyNote && <span className="font-normal text-body-soft"> · {lead.companyNote}</span>}
            <span className="font-normal text-body-soft"> · {lead.period}</span>
          </p>
          <p className="prose-body mt-3">{lead.summary}</p>
          {lead.results && (
            <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {lead.results.map((result) => (
                <div key={result.label} className="flex gap-4">
                  <dt className="sr-only">{result.label}</dt>
                  <dd className="w-20 shrink-0 text-3xl font-extrabold tabular-nums tracking-tight text-[var(--face-on-body)] [font-stretch:118%]">{result.value}</dd>
                  <dd className="text-[0.95rem] leading-6 text-body-soft">{result.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </article>
      )}
      <div className="mt-10 grid gap-8 border-t border-plastic-line pt-8 sm:grid-cols-2">
        {others.map((role) => (
          <article key={`${role.company}-${role.title}`}>
            <h3 className="text-lg font-bold">{role.title}</h3>
            <p className="text-sm font-semibold text-body-soft">{role.company} · {role.period}</p>
            <p className="mt-2 text-[0.95rem] leading-7 text-body-soft">{role.summary}</p>
          </article>
        ))}
        <article>
          <h3 className="text-lg font-bold">{education.school}</h3>
          <p className="text-sm font-semibold text-body-soft">{education.degree} · {education.period}</p>
          <p className="mt-2 text-[0.95rem] leading-7 text-body-soft">{education.summary}</p>
        </article>
      </div>
    </Section>
  )
}
