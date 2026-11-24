import { css } from '@emotion/react'
import { useFocusContext } from '@gamepark/react-game'
import { Material } from '@gamepark/rules-api'

/**
 * A counter is a location, laid above its pile: the framework darkens the pieces out of the focus of a tutorial step, not
 * the locations. The counter is darkened with its pile, when none of the pieces it counts is in the focus.
 */
export const usePlayedDown = (pile: Material) => {
  const { focus } = useFocusContext()
  if (!focus?.highlight) return false
  const indexes = pile.getIndexes()
  return !focus.materials.some((material) => material.type === pile.type && material.getIndexes().some((index) => indexes.includes(index)))
}

/** As the framework darkens the pieces with a transparent image */
export const playedDownCss = css`
  filter: brightness(0.5);
`
