import { profile } from '../content'
import { useStory, type StoryId } from '../components/storyContext'

const stops: { id: StoryId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'life', label: 'Life' },
  { id: 'contact', label: 'Contact' },
]

/* Header links open the same stories as the objects. They zoom out of a matching desk object when one exists (the flat fallback); in the 3D room they crossfade. */
export function Header() {
  const { open } = useStory()
  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-wood-deep">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-8">
        <a href="#top" className="inline-flex min-h-11 items-center text-base font-bold tracking-tight text-wood-text">{profile.name}</a>
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center text-sm font-semibold">
            {stops.map((stop) => (
              <li key={stop.id}>
                <button type="button" aria-haspopup="dialog" className="nav-link" onClick={() => open(stop.id)}>{stop.label}</button>
              </li>
            ))}
          </ul>
        </nav>
        <a href={profile.resume} target="_blank" rel="noreferrer" className="action !bg-highlight !text-ink text-sm md:hidden">Résumé</a>
      </div>
    </header>
  )
}
