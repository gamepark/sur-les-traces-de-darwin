import { css } from '@emotion/react'
import { MaterialItem } from '@gamepark/rules-api'

/**
 * When another notebook is viewed, the notebooks snap to their new place: the pieces on them snap with them, rather
 * than gliding on their own (the 0.2 s transition the framework gives to a still item). The moves of the game keep
 * their animations, which are not transitions.
 */
const noTransitionCss = css`
  && {
    transition: none;
  }
`

/** For getItemExtraCss: the pieces of a naturalist (on their notebook) snap with it */
export const snapOnViewChange = (item: MaterialItem) => (item.location.player !== undefined ? noTransitionCss : undefined)
