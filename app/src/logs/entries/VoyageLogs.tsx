import { MaterialLogProps } from '@gamepark/react-game'
import { MoveItem } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { BEAGLE_SPACES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/JourneyHelper'
import { FC } from 'react'
import { Trans } from 'react-i18next'
import beagle from '../../images/tokens/beagle.webp'
import { rulesOf } from '../logHelpers'
import { shipCss } from '../logs.css'

const Ship = () => <img src={beagle} alt="" css={shipCss} />

/** The Beagle sails as far as the tile taken (p. 8) */
export const VoyageLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const from = rulesOf(context.game).material(MaterialType.Beagle).getItem()!.location.x!
  const spaces = (move.location.x! - from + BEAGLE_SPACES) % BEAGLE_SPACES
  return (
    <>
      <Ship />
      <Trans i18nKey="log.voyage" defaults="Voyage: the Beagle sails {spaces, plural, one {# space} other {# spaces}}" values={{ spaces }} />
    </>
  )
}

/** The last tile of the draw pile is laid: the voyage is over (p. 11) */
export const EndOfVoyageLog: FC = () => (
  <>
    <Ship />
    <Trans i18nKey="log.end" defaults="End of the voyage: the draw pile is empty" />
  </>
)
