import { profile } from './content'
import { Header } from './sections/Nav'
import { Desk } from './components/Desk'
import { StoryProvider } from './components/Story'

/* The whole site is the desk: every story opens from an object on it, full screen. */
function App() {
  return (
    <StoryProvider>
      <div className="min-h-[100dvh] overflow-x-clip">
        <a href="#top" className="sr-only rounded-md bg-highlight px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">Skip to content</a>
        <Header />
        <main id="top" className="mx-auto max-w-7xl px-4 sm:px-8">
          <Desk />
        </main>
        <footer className="mx-auto flex max-w-7xl justify-between gap-4 px-4 pb-6 text-sm text-wood-text-soft sm:px-8">
          <p>© {new Date().getFullYear()} {profile.name} · Charlottesville</p>
          <p className="hidden xl:block">Pick things up and move them around. Click one to open it.</p>
        </footer>
      </div>
    </StoryProvider>
  )
}

export default App
