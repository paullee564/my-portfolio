import { lazy, Suspense } from 'react'
import { Header } from './sections/Nav'
import { Desk } from './components/Desk'
import { Intro } from './components/Intro'
import { StoryProvider } from './components/Story'

/* The 3D room loads on its own, so the intro card is readable before Three.js arrives. */
const Room = lazy(() => import('./components/Room'))

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/* The whole site is Paul's room: every story opens from something in it. Without WebGL, the flat desk stands in. */
function App() {
  const webgl = hasWebGL()
  return (
    <StoryProvider>
      <a href="#top" className="sr-only rounded-md bg-highlight px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">Skip to content</a>
      <Header />
      {webgl ? (
        <main id="top" className="room-stage">
          <Intro />
          <Suspense fallback={<p className="room-loading">Setting up the room…</p>}>
            <Room />
          </Suspense>
        </main>
      ) : (
        <main id="top" className="mx-auto max-w-7xl px-4 sm:px-8">
          <Desk />
        </main>
      )}
    </StoryProvider>
  )
}

export default App
