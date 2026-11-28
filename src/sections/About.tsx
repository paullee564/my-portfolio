import { profile, stackGroups } from '../content'
import { Section } from '../components/ui'

export function About() {
  return (
    <Section id="about" face="yellow" heading={<>Curious about how complex systems work, and how to make them <em>better for people.</em></>}>
      <p className="prose-body">{profile.about}</p>
      <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-3">
        {stackGroups.map((group) => (
          <div key={group.name}>
            <dt className="text-sm font-bold text-[var(--face-on-body)]">{group.name}</dt>
            <dd className="mt-2 text-[0.95rem] leading-7 text-body">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
