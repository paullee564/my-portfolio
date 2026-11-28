import { profile } from '../content'
import { Icon } from './ui'

/* The first thing a recruiter reads: name, what Paul does, the ask, and the résumé, over the room. */
export function Intro() {
  return (
    <section aria-labelledby="intro-heading" className="intro sheet paper-shadow">
      <h1 id="intro-heading" className="display text-[clamp(3rem,5.4vw,5.25rem)]">Paul<br />Lee</h1>
      <p className="mt-4 max-w-[34ch] text-pretty text-base leading-snug lg:text-lg">{profile.intro}</p>
      <p className="mt-3 text-base font-semibold"><span className="mark">Looking for a {profile.nextStop.long}.</span></p>
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <a href={profile.resume} target="_blank" rel="noreferrer" className="action action-primary"><Icon name="file" className="size-5" />Résumé (PDF)</a>
        <a href={`mailto:${profile.email}`} className="action action-quiet"><Icon name="mail" className="size-5" />Email me</a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="action action-quiet !px-2.5" aria-label="GitHub"><Icon name="github" className="size-5" /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="action action-quiet !px-2.5" aria-label="LinkedIn"><Icon name="linkedin" className="size-5" /></a>
      </div>
    </section>
  )
}
