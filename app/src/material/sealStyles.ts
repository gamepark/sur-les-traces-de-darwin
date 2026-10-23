import { css } from '@emotion/react'

/** The ragged edge of a wax seal */
export const sealEdge =
  'polygon(50% 0%, 61% 6%, 74% 3%, 80% 14%, 93% 18%, 92% 31%, 100% 42%, 94% 53%, 99% 66%, 89% 74%, 86% 88%, 73% 89%, 63% 99%, 51% 93%, 38% 99%, 29% 89%, 15% 88%, 12% 74%, 1% 66%, 6% 53%, 0% 42%, 8% 31%, 7% 18%, 20% 14%, 26% 3%, 39% 6%)'

/** The red wax, and lighter under the pointer */
export const sealWax = 'radial-gradient(circle at 38% 32%, #d94a3a, #a3161a 55%, #6d0d10)'
export const sealWaxHover = 'radial-gradient(circle at 38% 32%, #e8604e, #b81c20 55%, #7a1013)'
/** The ring pressed in the wax */
export const sealRing = 'inset 0 0 0 0.06em rgba(255, 210, 170, 0.45), inset 0 0.1em 0.2em rgba(0, 0, 0, 0.45)'

/** The slip of paper tucked under a seal, where the action is written */
export const slipCss = css`
  padding: 0.05em 0.5em 0.05em 0.75em;
  background: linear-gradient(180deg, #f8efd9, #e6d6b2);
  color: #3a2a1c;
  font-family: 'IM Fell English', Georgia, serif;
  font-size: 0.85em;
  box-shadow: 0 0.08em 0.2em rgba(60, 38, 10, 0.45);
  clip-path: polygon(0 0, 100% 4%, 97% 50%, 100% 96%, 0 100%);
`
