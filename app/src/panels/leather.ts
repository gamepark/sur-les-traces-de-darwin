import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'

/** The leather of each notebook, measured on its cover: the band of a notebook is cut in it, the journal writes its owner's name in it */
export const leather: Record<PlayerColor, string> = {
  [PlayerColor.Blue]: '#004a76',
  [PlayerColor.Green]: '#006a60',
  [PlayerColor.Yellow]: '#a26d05',
  [PlayerColor.Red]: '#89250b',
  [PlayerColor.Purple]: '#57335b'
}
