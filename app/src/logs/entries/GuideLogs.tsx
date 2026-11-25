import { MaterialLogProps } from '@gamepark/react-game'
import { MaterialGame, MoveItem } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { BEAGLE_SPACES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/JourneyHelper'
import { Memory } from '@gamepark/sur-les-traces-de-darwin/rules/Memory'
import { FC } from 'react'
import { Trans } from 'react-i18next'
import { guideDescription } from '../../material/TokenDescriptions'
import { BeagleLink } from '../LogLinks'
import { rulesOf } from '../logHelpers'
import { guideThumbCss, roundCss } from '../logs.css'
import { ActionIcon } from '../thumbs'

/** The Guide the naturalist discarded to Sail or Probe, remembered by the rules */
const GuideThumb: FC<{ game: MaterialGame }> = ({ game }) => {
  const guide = rulesOf(game).remind<keyof typeof guideDescription.images | undefined>(Memory.GuideUsed)
  const image = guideDescription.images[guide ?? 1]
  return (
    <ActionIcon>
      <img src={image} alt="" css={[guideThumbCss, roundCss]} />
    </ActionIcon>
  )
}

/** A Guide spent to Sail one space forward or back (p. 9) */
export const SailLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const from = rulesOf(context.game).material(MaterialType.Beagle).getItem()!.location.x!
  return (
    <>
      <GuideThumb game={context.game} />
      <span>
        {move.location.x === (from + 1) % BEAGLE_SPACES ? (
          <Trans i18nKey="log.sail.forward" defaults="<b>Guide</b>: sails the <beagle>Beagle</beagle> one space forward" components={{ b: <b />, beagle: <BeagleLink /> }} />
        ) : (
          <Trans i18nKey="log.sail.back" defaults="<b>Guide</b>: sails the <beagle>Beagle</beagle> one space back" components={{ b: <b />, beagle: <BeagleLink /> }} />
        )}
      </span>
    </>
  )
}

/** A Guide spent to Probe: the 3 facing tiles go under the draw pile, 3 new ones are revealed (p. 9) */
export const ProbeLog: FC<MaterialLogProps> = ({ context }) => (
  <>
    <GuideThumb game={context.game} />
    <span>
      <Trans i18nKey="log.probe" defaults="<b>Guide</b>: probes, 3 new tiles face the <beagle>Beagle</beagle>" components={{ b: <b />, beagle: <BeagleLink /> }} />
    </span>
  </>
)
