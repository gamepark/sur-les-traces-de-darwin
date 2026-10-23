import { css } from '@emotion/react'
import { faArrowDown } from '@fortawesome/free-solid-svg-icons/faArrowDown'
import { faBookOpen } from '@fortawesome/free-solid-svg-icons/faBookOpen'
import { faFeatherPointed } from '@fortawesome/free-solid-svg-icons/faFeatherPointed'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons/faMagnifyingGlass'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { PlayMoveButton, useLegalMoves, useRules } from '@gamepark/react-game'
import { isMoveItemType, isMoveItemTypeAtOnce, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { BEAGLE_SPACES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/JourneyHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import guide from '../../images/tokens/guide-1.jpg'

/**
 * The actions of a help window: the same moves as the seals on the table, so that the player can act right after reading.
 * Playing one closes the window.
 */
const Action: FC<{ move: MaterialMove; icon: ReactNode; onPlay: () => void; children: ReactNode }> = ({ move, icon, onPlay, children }) => (
  <PlayMoveButton move={move} onPlay={onPlay} css={actionCss}>
    {icon}
    {children}
  </PlayMoveButton>
)

const GuideIcon = () => <img src={guide} alt="" css={guideCss} />

/** Study an animal or take inspiration from a character */
export const TileActions: FC<{ itemIndex?: number; character: boolean; closeDialog: () => void }> = ({ itemIndex, character, closeDialog }) => {
  const { t } = useTranslation()
  const move = useLegalMoves(isMoveItemType(MaterialType.Tile)).find(
    (move) => move.itemIndex === itemIndex && move.location.type !== LocationType.TileDeck
  )
  if (!move) return null
  return (
    <div css={rowCss}>
      <Action move={move} onPlay={closeDialog} icon={<FontAwesomeIcon icon={character ? faFeatherPointed : faMagnifyingGlass} />}>
        {character ? t('button.inspire', 'Take inspiration') : t('button.study', 'Study')}
      </Action>
    </div>
  )
}

/** Take a Theory, or return it under the draw pile */
export const TheoryActions: FC<{ itemIndex?: number; closeDialog: () => void }> = ({ itemIndex, closeDialog }) => {
  const { t } = useTranslation()
  const move = useLegalMoves(isMoveItemType(MaterialType.Theory)).find((move) => move.itemIndex === itemIndex)
  if (!move) return null
  const returned = move.location.type === LocationType.TheoryDeck
  return (
    <div css={rowCss}>
      <Action move={move} onPlay={closeDialog} icon={<FontAwesomeIcon icon={returned ? faArrowDown : faBookOpen} />}>
        {returned ? t('button.return-theory', 'Return') : t('button.take-theory', 'Take')}
      </Action>
    </div>
  )
}

/** Use a Guide: Sail back or forward, or Probe */
export const GuideActions: FC<{ closeDialog: () => void }> = ({ closeDialog }) => {
  const { t } = useTranslation()
  const sails = useLegalMoves(isMoveItemType(MaterialType.Beagle))
  const probe = useLegalMoves(isMoveItemTypeAtOnce(MaterialType.Tile))[0]
  const beagle = useRules<SurLesTracesDeDarwinRules>()!.material(MaterialType.Beagle).getItem()!.location.x!
  if (!sails.length && !probe) return null
  return (
    <div css={rowCss}>
      {sails.map((move) => (
        <Action key={move.location.x} move={move} onPlay={closeDialog} icon={<GuideIcon />}>
          {move.location.x === (beagle + 1) % BEAGLE_SPACES ? t('button.sail-forward', 'Sail forward') : t('button.sail-back', 'Sail back')}
        </Action>
      ))}
      {probe && (
        <Action move={probe} onPlay={closeDialog} icon={<GuideIcon />}>
          {t('button.probe', 'Probe')}
        </Action>
      )}
    </div>
  )
}


const rowCss = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6em;
  margin: 0.2em 0 0.4em;
`

const actionCss = css`
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  margin: 0;
  padding: 0.3em 1em 0.3em 0.5em;
  font-size: 1em;
`

const guideCss = css`
  && {
    height: 1.3em;
    width: auto;
    border-radius: 50%;
    top: 0;
  }
`
