import { MaterialHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { Theory, TheoryDescriptions, TheoryScoring } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { TFunction } from 'i18next'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { theoryBackImage } from '../backImages'
import { Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { TheoryActions } from './HelpActions'
import { PieceLink } from './HelpLink'
import { ClassPill, EcosystemPill } from './LabelPills'
import { TileIconLink } from './TileIconLink'
import { theoryChapter, theoryTitle } from './labels'
import { SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

const quarterNames = ['top left', 'top right', 'bottom left', 'bottom right']

/** What a Theory counts at the end of the game, in words */
const theoryRule = (t: TFunction, theory: Theory) => {
  const { vp, scoring, animalClass, ecosystem, quarter } = TheoryDescriptions[theory]
  switch (scoring) {
    case TheoryScoring.AnimalClass:
      return (
        <Trans
          i18nKey="help.theory.class"
          defaults="{vp} VP per animal <cls/> you studied, covered ones included."
          values={{ vp }}
          components={{ cls: <ClassPill animalClass={animalClass!} inline /> }}
        />
      )
    case TheoryScoring.Ecosystem:
      return (
        <Trans
          i18nKey="help.theory.ecosystem"
          defaults="{vp} VP per animal <eco/> you studied, covered ones included."
          values={{ vp }}
          components={{ eco: <EcosystemPill ecosystem={ecosystem!} inline /> }}
        />
      )
    case TheoryScoring.Quarter:
      return t(`help.theory.quarter.${quarter}`, {
        defaultValue: `{vp} VP per animal you studied in the ${quarterNames[quarter! - 1]} quarter of your notebook, covered ones included.`,
        vp
      })
    case TheoryScoring.Theory:
      return t('help.theory.theories', { defaultValue: '{vp} VP per Theory you developed, this one included.', vp })
    case TheoryScoring.GuideIcon:
      return <Trans i18nKey="help.theory.guides" defaults="{vp} VP per <icon/> visible on your tiles (not per Guide token)." values={{ vp }} components={{ icon: <TileIconLink icon="guide" /> }} />
    case TheoryScoring.Publication:
      return t('help.theory.publications', { defaultValue: '{vp} VP per Publication you wrote.', vp })
    case TheoryScoring.Emblematic:
      return <Trans i18nKey="help.theory.emblematic" defaults="{vp} VP per visible emblematic animal (<icon/>)." values={{ vp }} components={{ icon: <TileIconLink icon="crown" /> }} />
  }
}

export const TheoryHelp: FC<MaterialHelpProps> = ({ item, itemIndex, closeDialog }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId<PlayerColor>()
  const theory = item.id as Theory | undefined
  const owner = item.location?.type === LocationType.TheorySpace ? (item.location.player as PlayerColor) : undefined
  const ownerName = usePlayerName(owner)
  if (theory === undefined) {
    const pile = item.location?.id
    const count = rules.material(MaterialType.Theory).location((l) => l.type === LocationType.TheoryDeck && l.id === pile).length
    return (
      <SpecimenSheet
        title={t('help.theory-deck', 'The Theory draw pile')}
        subtitle={t('help.theory-deck.count', { defaultValue: '{count, plural, =0 {No Theory left} one {# Theory left} other {# Theories left}}', count })}
        actions={<TheoryActions itemIndex={itemIndex} closeDialog={closeDialog} />}
      >
        <SheetSection title={t('help.theory-deck.when', 'When you develop a Theory')}>
          <SheetLine icon={<SheetIcon src={theoryBackImage()} />}>{t('help.theory-deck.take', 'You may take the Theory on top of this pile, without knowing it, rather than one on display.')}</SheetLine>
        </SheetSection>
      </SpecimenSheet>
    )
  }
  const reader = owner ?? me
  const value = reader !== undefined ? new ScoreHelper(rules.game, reader).getTheoryScore(theory) : undefined
  const copies = TheoryDescriptions[theory].copies
  return (
    <SpecimenSheet
      title={theoryTitle(t, theory)}
      subtitle={`${t('help.theory.kind', 'Theory')} · ${theoryChapter(t, theory)} · ${t('help.theory.copies', { defaultValue: '{count, plural, one {single copy} other {# copies}}', count: copies })}`}
      story={t('help.theory.story', 'Each Theory is a chapter of On the Origin of Species, which Darwin published in 1859.')}
      actions={<TheoryActions itemIndex={itemIndex} closeDialog={closeDialog} />}
    >
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine
          icon={<SheetIcon src={theoryBackImage()} />}
          now={
            value !== undefined &&
            (owner === undefined || owner === me
              ? t('help.theory.now', { defaultValue: 'Now: {vp} VP for you.', vp: value })
              : t('help.theory.now.other', { defaultValue: 'Now: {vp} VP for {player}.', vp: value, player: ownerName }))
          }
        >
          {theoryRule(t, theory)}
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.theory.how', 'How to develop it')}>
        <SheetLine>
          <Trans
            i18nKey="help.theory.develop"
            defaults="Study an animal on a space of your notebook that already holds one: you take a Theory, on display or from the top of a draw pile. <darwin>Charles Darwin</darwin> gives one too."
            components={{ darwin: <PieceLink type={MaterialType.Tile} id={Tile.CharlesDarwin} /> }}
          />
        </SheetLine>
        <SheetLine>{t('help.theory.max', 'You may own both copies of a Theory, but no more than 6 Theories: with a 7th, return one under a draw pile.')}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
