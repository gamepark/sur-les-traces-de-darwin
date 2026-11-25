import { css } from '@emotion/react'
import { faArrowDown } from '@fortawesome/free-solid-svg-icons/faArrowDown'
import { faBookOpen } from '@fortawesome/free-solid-svg-icons/faBookOpen'
import { faFeatherPointed } from '@fortawesome/free-solid-svg-icons/faFeatherPointed'
import { faHand } from '@fortawesome/free-solid-svg-icons/faHand'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { PlayMoveButton, useLegalMoves, useRules } from '@gamepark/react-game'
import { isMoveItemType, isMoveItemTypeAtOnce, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { BEAGLE_SPACES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/JourneyHelper'
import { TheoryPile } from '@gamepark/sur-les-traces-de-darwin/rules/DevelopTheoryRule'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import guide from '../../images/tokens/guide-1.jpg'
import { sealEdge, sealRing, sealWax, sealWaxHover, slipCss } from '../sealStyles'

/**
 * The actions of a help window: the same moves as the seals on the table, so that the player can act right after reading.
 * Playing one closes the window.
 */
const Action: FC<{ move: MaterialMove; icon: ReactNode; onPlay: () => void; children: ReactNode }> = ({ move, icon, onPlay, children }) => (
  <PlayMoveButton move={move} onPlay={onPlay} css={actionCss}>
    <span css={sealCss}>{icon}</span>
    <span css={[slipCss, labelCss]}>{children}</span>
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
      <Action move={move} onPlay={closeDialog} icon={<FontAwesomeIcon icon={character ? faFeatherPointed : faHand} />}>
        {character ? t('button.inspire', 'Take inspiration') : t('button.study', 'Study')}
      </Action>
    </div>
  )
}

/** Take a Theory, or return it under one of the two draw piles */
export const TheoryActions: FC<{ itemIndex?: number; closeDialog: () => void }> = ({ itemIndex, closeDialog }) => {
  const { t } = useTranslation()
  const moves = useLegalMoves(isMoveItemType(MaterialType.Theory)).filter((move) => move.itemIndex === itemIndex)
  if (!moves.length) return null
  return (
    <div css={rowCss}>
      {moves.map((move) =>
        move.location.type === LocationType.TheoryDeck ? (
          <Action key={move.location.id} move={move} onPlay={closeDialog} icon={<FontAwesomeIcon icon={faArrowDown} />}>
            {move.location.id === TheoryPile.First ? t('button.return-theory.first', 'Under the upper pile') : t('button.return-theory.second', 'Under the lower pile')}
          </Action>
        ) : (
          <Action key="take" move={move} onPlay={closeDialog} icon={<FontAwesomeIcon icon={faBookOpen} />}>
            {t('button.take-theory', 'Take')}
          </Action>
        )
      )}
    </div>
  )
}

/** Use a Guide: discard it, then Sail back or forward, or Probe */
export const GuideActions: FC<{ itemIndex?: number; closeDialog: () => void }> = ({ itemIndex, closeDialog }) => {
  const { t } = useTranslation()
  const discard = useLegalMoves(isMoveItemType(MaterialType.Guide)).find((move) => itemIndex === undefined || move.itemIndex === itemIndex)
  const sails = useLegalMoves(isMoveItemType(MaterialType.Beagle))
  const probe = useLegalMoves(isMoveItemTypeAtOnce(MaterialType.Tile))[0]
  const beagle = useRules<SurLesTracesDeDarwinRules>()!.material(MaterialType.Beagle).getItem()!.location.x!
  if (!discard && !sails.length && !probe) return null
  return (
    <div css={rowCss}>
      {discard && (
        <Action move={discard} onPlay={closeDialog} icon={<GuideIcon />}>
          {t('button.use-guide', 'Use')}
        </Action>
      )}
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

/** The seal of the table, its slip beside it: the dialog's own button look is undone */
const actionCss = css`
  && {
    display: inline-flex;
    align-items: center;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
    text-shadow: none;
    font-size: 1.15em;
    cursor: pointer;
  }

  &&:hover > span:first-of-type::before {
    background: ${sealWaxHover};
  }
`

const sealCss = css`
  position: relative;
  z-index: 1;
  display: inline-grid;
  place-items: center;
  width: 1.7em;
  height: 1.7em;
  color: #f3c9a0;
  filter: drop-shadow(0 0.08em 0.1em rgba(0, 0, 0, 0.5));

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: ${sealWax};
    clip-path: ${sealEdge};
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0.27em;
    border-radius: 50%;
    box-shadow: ${sealRing};
  }

  > svg {
    font-size: 0.8em;
  }
`

const labelCss = css`
  margin-left: -0.35em;
  font-size: 1em;
`

const guideCss = css`
  && {
    height: 1.05em;
    width: auto;
    border-radius: 50%;
    top: 0;
  }
`
