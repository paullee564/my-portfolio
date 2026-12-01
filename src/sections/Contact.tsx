import { profile } from '../content'
import { Icon } from '../components/ui'

/* The sticky note, opened up: the note itself, with the email big enough to hit from across the room. */
export function Contact() {
  return (
    <article aria-labelledby="contact-heading">
      <div className="mx-auto flex min-h-[100svh] max-w-5xl flex-col justify-center px-5 py-24 sm:px-10">
      <h2 id="contact-heading" className="display text-[clamp(3.2rem,10vw,8rem)]">Let&apos;s build something useful.</h2>
      <p className="mt-8 max-w-[42ch] text-xl leading-snug">Open to Summer 2027 software engineering internships. Email is the fastest way to reach me.</p>
      <a href={`mailto:${profile.email}`} className="text-link mt-8 self-start break-all text-[clamp(1.6rem,4.6vw,3.2rem)] font-extrabold tracking-tight [font-stretch:110%]">{profile.email}</a>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href={profile.resume} target="_blank" rel="noreferrer" className="action action-primary"><Icon name="file" className="size-5" />Résumé (PDF)</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="action action-quiet"><Icon name="linkedin" className="size-5" />LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="action action-quiet"><Icon name="github" className="size-5" />GitHub</a>
      </div>
      </div>
    </article>
  )
}
