import { PlayMoveButton, useLegalMove, useLegalMoves, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { isCustomMoveType, isMoveItemType, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { CustomMoveType } from '@gamepark/sur-les-traces-de-darwin/rules/CustomMoveType'
import { Memory } from '@gamepark/sur-les-traces-de-darwin/rules/Memory'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { Trans, useTranslation } from 'react-i18next'
import { isCorrespondences } from '../expansion'

const useActivePlayer = () => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId()
  const player = rules.getActivePlayer()
  const name = usePlayerName(player)
  return { itsMe: player !== undefined && player === me, name }
}

/** A correspondence can be sent: a tile of the England board can be taken */
const useCanCorrespond = () => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const moves = useLegalMoves<MaterialMove>(isMoveItemType(MaterialType.Tile)).filter(isMoveItemType(MaterialType.Tile))
  return moves.some((move) => {
    const type = rules.material(MaterialType.Tile).getItem(move.itemIndex).location.type
    return type === LocationType.EnglandCharacterPile || type === LocationType.EnglandAnimalPile
  })
}

/**
 * With Correspondances, the Characters are on the England board and no longer on the Journey board (rules p. 2): the
 * study is of an animal only
 */
export const StudyHeader = () => {
  const { t } = useTranslation()
  const { itsMe, name } = useActivePlayer()
  const canCorrespond = useCanCorrespond()
  const expansion = isCorrespondences(useRules<SurLesTracesDeDarwinRules>()!)
  if (!itsMe) {
    return expansion ? (
      <>{t('header.study.animal', { defaultValue: '{player} must study an animal', player: name })}</>
    ) : (
      <>{t('header.study', { defaultValue: '{player} must study an animal or take inspiration from a character', player: name })}</>
    )
  }
  if (expansion) {
    return canCorrespond ? (
      <>{t('header.study.me.animal.correspondence', 'Study an animal facing the Beagle, or send a Correspondence')}</>
    ) : (
      <>{t('header.study.me.animal', 'Study an animal facing the Beagle')}</>
    )
  }
  return <>{t('header.study.me', 'Study an animal or take inspiration from a character facing the Beagle')}</>
}

/** A Guide was discarded: it is used now */
export const GuideHeader = () => {
  const { t } = useTranslation()
  const { itsMe, name } = useActivePlayer()
  return itsMe ? (
    <>{t('header.guide.me', 'Use your Guide: move the Beagle or Probe the tiles facing it')}</>
  ) : (
    <>{t('header.guide', { defaultValue: '{player} uses a Guide', player: name })}</>
  )
}

export const DevelopTheoryHeader = () => {
  const { t } = useTranslation()
  const { itsMe, name } = useActivePlayer()
  return itsMe ? (
    <>{t('header.theory.me', 'Develop a Theory: take one on display or from the top of a draw pile')}</>
  ) : (
    <>{t('header.theory', { defaultValue: '{player} must develop a Theory', player: name })}</>
  )
}

export const ReturnTheoryHeader = () => {
  const { t } = useTranslation()
  const { itsMe, name } = useActivePlayer()
  // The Theory chosen with its seal: each draw pile has its seal
  const chosen = useRules<SurLesTracesDeDarwinRules>()?.material(MaterialType.Theory).selected().length
  if (itsMe && chosen) return <>{t('header.return-theory.pile', 'Choose the draw pile to discard this Theory under')}</>
  return itsMe ? (
    <>{t('header.return-theory.me', 'You have 7 Theories: discard one under a draw pile')}</>
  ) : (
    <>{t('header.return-theory', { defaultValue: '{player} must discard a Theory under a draw pile', player: name })}</>
  )
}

export const VoyageHeader = () => {
  const { t } = useTranslation()
  return <>{t('header.voyage', 'Voyage of the Beagle')}</>
}

export const BonusHeader = () => {
  const { t } = useTranslation()
  const { name } = useActivePlayer()
  return <>{t('header.bonus', { defaultValue: '{player} takes the bonuses', player: name })}</>
}

/** Correspondances: after the Beagle sailed, a correspondence may still be sent */
export const CorrespondenceHeader = () => {
  const { t } = useTranslation()
  const { itsMe, name } = useActivePlayer()
  const pass = useLegalMove<MaterialMove>(isCustomMoveType(CustomMoveType.Pass))
  if (!itsMe) return <>{t('header.correspondence', { defaultValue: '{player} may send a Correspondence', player: name })}</>
  return (
    <Trans
      i18nKey="header.correspondence.me"
      defaults="Send a Correspondence or <pass>end your turn</pass>"
      components={{ pass: <PlayMoveButton move={pass} /> }}
    />
  )
}

/** Emma Darwin: take a Theory on display, then put one of yours in its place */
export const SwapTheoryHeader = () => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const { itsMe, name } = useActivePlayer()
  const pass = useLegalMove<MaterialMove>(isCustomMoveType(CustomMoveType.Pass))
  if (!itsMe) return <>{t('header.swap-theory', { defaultValue: '{player} may swap a Theory with one on display', player: name })}</>
  if (rules.remind(Memory.SwapSlot) !== undefined) return <>{t('header.swap-theory.give', 'Put one of your Theories in its place on the display')}</>
  return (
    <Trans
      i18nKey="header.swap-theory.me"
      defaults="Emma Darwin: take a Theory on display to swap it with one of yours, or <pass>swap none</pass>"
      components={{ pass: <PlayMoveButton move={pass} /> }}
    />
  )
}
