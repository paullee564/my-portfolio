import { createContext, useContext } from 'react'

export type StoryId =
  | 'about' | 'work' | 'experience' | 'life' | 'contact'
  | 'running' | 'lifting' | 'baking' | 'reading' | 'cubing' | 'bus' | 'trips'
  | 'abroad' | 'photo'

type StoryApi = {
  open: (id: StoryId, origin?: HTMLElement | null, focusId?: string, onClosed?: () => void) => void
  /* Swap the open story for another without closing (the Life page's index). */
  go: (id: StoryId) => void
}
export const StoryContext = createContext<StoryApi>({ open: () => {}, go: () => {} })
export const useStory = () => useContext(StoryContext)
