import { profile } from '../content'
import { Icon } from '../components/ui'
import { Cube } from '../components/Cube'

export function Hero() {
  return (
    <section id="intro" className="grid gap-14 pb-16 pt-10 sm:pb-24 sm:pt-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] xl:items-center xl:gap-12">
      <div className="min-w-0">
        <h1 className="display text-[clamp(4rem,12vw,8rem)]">
          Paul<br />Lee
        </h1>
        <p className="mt-8 max-w-[34ch] text-pretty text-xl leading-snug text-body sm:text-2xl">{profile.intro}</p>
        <p className="mt-5 flex items-center gap-3 text-base font-semibold text-body-soft">
          <span aria-hidden="true" className="size-3 shrink-0 rounded-[3px] bg-[#ff5f14]" />
          Looking for a {profile.nextStop.long}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href={profile.resume} target="_blank" rel="noreferrer" className="action action-primary"><Icon name="file" className="size-5" />Résumé (PDF)</a>
          <a href={`mailto:${profile.email}`} className="action action-quiet"><Icon name="mail" className="size-5" />Email me</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="action action-quiet !px-3.5" aria-label="GitHub"><Icon name="github" className="size-5" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="action action-quiet !px-3.5" aria-label="LinkedIn"><Icon name="linkedin" className="size-5" /></a>
        </div>
      </div>
      <Cube />
    </section>
  )
}
