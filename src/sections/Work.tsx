import { projectId, projects } from '../content'
import { Section } from '../components/ui'

export function Work() {
  return (
    <Section id="work" heading={<>Projects with <em>purpose.</em></>}>
      <ol className="divide-y divide-rule">
        {projects.map((project) => (
          <li key={project.title} id={projectId(project.title)} className="scroll-mt-24 py-8 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-2xl font-bold tracking-tight [font-stretch:110%]">{project.title}</h3>
                <p className="text-sm font-semibold tabular-nums text-ink-soft">{project.period}</p>
              </div>
              <p className="mt-3 max-w-[62ch] text-[1.0625rem] leading-7 text-ink">{project.description}</p>
              <p className="prose-body mt-2 !text-base">{project.impact}</p>
              <p className="mt-4 text-sm leading-6 text-ink-label">{project.tags.join(' · ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
