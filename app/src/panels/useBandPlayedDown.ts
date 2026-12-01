import { MaterialFocus, useFocusContext } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'

/** The notebooks a focus shows whole, as static items (in a list or by type), and the bands it shows (NotebookBandLocator) */
const focusedBands = (focus: MaterialFocus) => {
  const { staticItems, locations } = focus
  const notebooks = Array.isArray(staticItems)
    ? staticItems.filter(({ type }) => type === MaterialType.Notebook).map(({ item }) => item)
    : (staticItems[MaterialType.Notebook] ?? [])
  return [
    ...notebooks.map((item) => item.location.player),
    ...locations.filter((location) => location.type === LocationType.NotebookBand).map((location) => location.player)
  ]
}

/**
 * While a focus darkens what it does not show (the tutorial), the band of a notebook is darkened like the pieces of the
 * table, unless the focus shows that band, or its notebook whole
 */
export const useBandPlayedDown = () => {
  const { focus } = useFocusContext()
  return (player: PlayerColor) => !!focus?.highlight && !focusedBands(focus).includes(player)
}
