import { usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { useTranslation } from 'react-i18next'

const useActivePlayer = () => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId()
  const player = rules.getActivePlayer()
  const name = usePlayerName(player)
  return { itsMe: player !== undefined && player === me, name }
}

export const StudyHeader = () => {
  const { t } = useTranslation()
  const { itsMe, name } = useActivePlayer()
  return itsMe ? (
    <>{t('header.study.me', 'Study an animal or take inspiration from a character facing the Beagle')}</>
  ) : (
    <>{t('header.study', { defaultValue: '{player} must study an animal or take inspiration from a character', player: name })}</>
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
  return itsMe ? (
    <>{t('header.return-theory.me', 'You have 7 Theories: return one to the bottom of a draw pile')}</>
  ) : (
    <>{t('header.return-theory', { defaultValue: '{player} must return a Theory to the bottom of a draw pile', player: name })}</>
  )
}

export const VoyageHeader = () => {
  const { t } = useTranslation()
  return <>{t('header.voyage', 'Voyage of the Beagle')}</>
}
