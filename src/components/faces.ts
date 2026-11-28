import type { CSSProperties } from 'react'

/* The six sticker colors. `ink` is text on the sticker; `onBody` is the same hue made readable on the black body. */
export const faces = {
  white: { sticker: '#f2f2ee', ink: '#141414', onBody: '#f2f2ee' },
  yellow: { sticker: '#ffd500', ink: '#141414', onBody: '#ffd500' },
  blue: { sticker: '#0b5bc9', ink: '#ffffff', onBody: '#6aa2f2' },
  orange: { sticker: '#ff5f14', ink: '#141414', onBody: '#ff7a3d' },
  green: { sticker: '#00a865', ink: '#0d0d0d', onBody: '#2fd08e' },
  red: { sticker: '#d0233f', ink: '#ffffff', onBody: '#ff5c74' },
} as const

export type FaceName = keyof typeof faces

export function faceStyle(face: FaceName): CSSProperties {
  const f = faces[face]
  return { '--face': f.sticker, '--face-ink': f.ink, '--face-on-body': f.onBody } as CSSProperties
}
