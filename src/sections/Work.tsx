import { useState, type KeyboardEvent } from 'react'
import { projectId, projects } from '../content'

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/* The laptop, opened up: a window with one folder per project and its README beside it. */
export function Work({ focus }: { focus?: string }) {
  const [active, setActive] = useState(() => Math.max(0, projects.findIndex((project) => projectId(project.title) === focus)))
  const project = projects[active] ?? projects[0]

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + projects.length) % projects.length
    setActive(next)
    document.getElementById(`tab-${next}`)?.focus()
  }

  if (!project) return null
  return (
    <article aria-labelledby="work-heading" className="mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-8 lg:pt-24">
      <h2 id="work-heading" className="section-heading">Projects with <em>purpose.</em></h2>

      <div className="os-window mt-8">
        <div className="os-titlebar" aria-hidden="true"><i /><i /><i /><span>~/projects/{slug(project.title)}</span></div>
        <div className="grid md:grid-cols-[16rem_minmax(0,1fr)]">
          <div role="tablist" aria-label="Projects" aria-orientation="vertical" className="os-sidebar">
            {projects.map((item, index) => (
              <button
                key={item.title}
                id={`tab-${index}`}
                role="tab"
                type="button"
                aria-selected={index === active}
                aria-controls="work-readme"
                tabIndex={index === active ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={onKeyDown}
                className="os-file"
              >
                <span id={projectId(item.title)} className="block truncate font-mono text-[0.85rem]">{slug(item.title)}/</span>
                <span className="block text-xs opacity-70">{item.period}</span>
              </button>
            ))}
          </div>

          <div role="tabpanel" id="work-readme" aria-labelledby={`tab-${active}`} className="os-readme">
            <p className="font-mono text-sm text-[#8b93a1]">README.md</p>
            <h3 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.02] tracking-tight [font-stretch:115%]">{project.title}</h3>
            <p className="mt-2 text-sm text-[#9aa3b2]">{project.period}</p>

            <p className="mt-8 flex items-baseline gap-4">
              <span className="text-[clamp(3rem,7vw,5rem)] font-extrabold leading-none tabular-nums text-highlight [font-stretch:120%]">{project.stat.value}</span>
              <span className="max-w-[18ch] text-base text-[#c9ced8]">{project.stat.label}</span>
            </p>

            <p className="mt-8 max-w-[60ch] text-lg leading-8 text-[#eef0f4]">{project.description}</p>
            <p className="mt-3 max-w-[62ch] leading-7 text-[#aab2c0]">{project.impact}</p>

            <h4 className="mt-10 font-mono text-sm text-[#8b93a1]">## Stack</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => <li key={tag} className="os-chip">{tag}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}
