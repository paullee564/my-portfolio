import { createContext, useContext } from 'react'

export type StoryId = 'about' | 'work' | 'experience' | 'life' | 'contact'

type StoryApi = { open: (id: StoryId, origin?: HTMLElement | null, focusId?: string, onClosed?: () => void) => void }
export const StoryContext = createContext<StoryApi>({ open: () => {} })
export const useStory = () => useContext(StoryContext)
