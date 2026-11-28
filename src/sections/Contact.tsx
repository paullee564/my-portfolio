import { profile } from '../content'
import { Icon, Section } from '../components/ui'

export function Contact() {
  return (
    <Section id="contact" face="red" heading={<>Let&apos;s build something <em>useful.</em></>}>
      <p className="prose-body">Open to Summer 2027 software engineering internships. Email is the fastest way to reach me.</p>
      <a href={`mailto:${profile.email}`} className="text-link mt-6 inline-block break-all text-[clamp(1.5rem,4vw,2.5rem)] font-bold tracking-tight [font-stretch:110%]">{profile.email}</a>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={profile.resume} target="_blank" rel="noreferrer" className="action action-primary"><Icon name="file" className="size-5" />Résumé (PDF)</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="action action-quiet"><Icon name="linkedin" className="size-5" />LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="action action-quiet"><Icon name="github" className="size-5" />GitHub</a>
      </div>
    </Section>
  )
}
