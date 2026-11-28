import { profile } from './content'
import { Header, MobileNav } from './sections/Nav'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Work } from './sections/Work'
import { Experience } from './sections/Experience'
import { Life } from './sections/Life'
import { Contact } from './sections/Contact'

function App() {
  return (
    <div className="min-h-[100dvh] overflow-x-clip">
      <a href="#top" className="sr-only rounded-md bg-body px-4 py-2 font-semibold text-plastic focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">Skip to content</a>
      <Header />

      <main id="top" className="mx-auto max-w-7xl px-4 pb-28 sm:px-8 md:pb-16">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Life />
        <Contact />

        <footer className="flex flex-col justify-between gap-2 border-t border-plastic-line pt-6 text-sm text-body-soft sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name} · Designed and built in Charlottesville</p>
          <p>React · TypeScript · Tailwind</p>
        </footer>
      </main>

      <MobileNav />
    </div>
  )
}

export default App
