import { useEffect, useState, type CSSProperties } from 'react'
import { profile } from '../content'
import { faces, type FaceName } from '../components/faces'
import { Swatch } from '../components/ui'

const stops: { id: string; label: string; face: FaceName }[] = [
  { id: 'about', label: 'About', face: 'yellow' },
  { id: 'work', label: 'Work', face: 'blue' },
  { id: 'experience', label: 'Experience', face: 'orange' },
  { id: 'life', label: 'Life', face: 'green' },
  { id: 'contact', label: 'Contact', face: 'red' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-plastic-line bg-plastic">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-base font-bold tracking-tight">
          <span aria-hidden="true" className="grid size-6 grid-cols-3 gap-[2px] rounded-[4px] bg-black p-[2px]">
            {(['white', 'white', 'yellow', 'blue', 'white', 'orange', 'green', 'red', 'white'] as FaceName[]).map((face, index) => (
              <span key={index} className="rounded-[1px]" style={{ background: faces[face].sticker }} />
            ))}
          </span>
          {profile.name}
        </a>
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm font-semibold">
            {stops.map((stop) => (
              <li key={stop.id}>
                <a href={`#${stop.id}`} className="nav-link" style={{ '--nav-accent': faces[stop.face].sticker } as CSSProperties}>{stop.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={profile.resume} target="_blank" rel="noreferrer" className="action action-primary !min-h-9 !px-3.5 text-sm md:hidden">Résumé</a>
      </div>
    </header>
  )
}

export function MobileNav() {
  /* Hidden while the hero cube is on screen, so it never covers the cube or doubles its side buttons. */
  const [overHero, setOverHero] = useState(() => typeof IntersectionObserver !== 'undefined')
  useEffect(() => {
    const hero = document.getElementById('intro')
    if (!hero || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setOverHero(Boolean(entry?.isIntersecting)), { threshold: 0.15 })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Section navigation" inert={overHero} data-hidden={overHero} className="mobile-nav fixed inset-x-0 bottom-0 z-40 border-t border-plastic-line bg-plastic pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-5">
        {stops.map((stop) => (
          <li key={stop.id}>
            <a href={`#${stop.id}`} className="flex flex-col items-center gap-1.5 py-2.5 text-[0.72rem] font-semibold text-body-soft active:text-body">
              <Swatch face={stop.face} />{stop.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
