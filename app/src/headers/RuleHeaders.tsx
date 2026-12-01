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
      <>{t('header.study.animal', { player: name })}</>
    ) : (
      <>{t('header.study', { player: name })}</>
    )
  }
  if (expansion) {
    return canCorrespond ? (
      <>{t('header.study.me.animal.correspondence')}</>
    ) : (
      <>{t('header.study.me.animal')}</>
    )
  }
  return <>{t('header.study.me')}</>
}

/** A Guide was discarded: it is used now */
export const GuideHeader = () => {
  const { t } = useTranslation()
  const { itsMe, name } = useActivePlayer()
  return itsMe ? (
    <>{t('header.guide.me')}</>
  ) : (
    <>{t('header.guide', { player: name })}</>
  )
}

export const DevelopTheoryHeader = () => {
  const { t } = useTranslation()
  const { itsMe, name } = useActivePlayer()
  return itsMe ? (
    <>{t('header.theory.me')}</>
  ) : (
    <>{t('header.theory', { player: name })}</>
  )
}

export const ReturnTheoryHeader = () => {
  const { t } = useTranslation()
  const { itsMe, name } = useActivePlayer()
  // The Theory chosen with its seal: each draw pile has its seal
  const chosen = useRules<SurLesTracesDeDarwinRules>()?.material(MaterialType.Theory).selected().length
  if (itsMe && chosen) return <>{t('header.return-theory.pile')}</>
  return itsMe ? (
    <>{t('header.return-theory.me')}</>
  ) : (
    <>{t('header.return-theory', { player: name })}</>
  )
}

export const VoyageHeader = () => {
  const { t } = useTranslation()
  return <>{t('header.voyage')}</>
}

export const BonusHeader = () => {
  const { t } = useTranslation()
  const { name } = useActivePlayer()
  return <>{t('header.bonus', { player: name })}</>
}

/** Correspondances: after the Beagle sailed, a correspondence may still be sent */
export const CorrespondenceHeader = () => {
  const { t } = useTranslation()
  const { itsMe, name } = useActivePlayer()
  const pass = useLegalMove<MaterialMove>(isCustomMoveType(CustomMoveType.Pass))
  if (!itsMe) return <>{t('header.correspondence', { player: name })}</>
  return (
    <Trans
      i18nKey="header.correspondence.me"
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
  if (!itsMe) return <>{t('header.swap-theory', { player: name })}</>
  if (rules.remind(Memory.SwapSlot) !== undefined) return <>{t('header.swap-theory.give')}</>
  return (
    <Trans
      i18nKey="header.swap-theory.me"
      components={{ pass: <PlayMoveButton move={pass} /> }}
    />
  )
}
