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
import { TheoryActions } from './HelpActions'
import { pieceIcons } from './PieceIcons'
import { ClassPill, EcosystemPill } from './LabelPills'
import { TileIconLink } from './TileIconLink'
import { theoryChapter, theoryTitle } from './labels'
import { SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/** What a Theory counts at the end of the game, in words */
const theoryRule = (t: TFunction, theory: Theory) => {
  const { vp, scoring, animalClass, ecosystem, quarter } = TheoryDescriptions[theory]
  switch (scoring) {
    case TheoryScoring.AnimalClass:
      return (
        <Trans
          i18nKey="help.theory.class"
          values={{ vp }}
          components={{ cls: <ClassPill animalClass={animalClass!} inline /> }}
        />
      )
    case TheoryScoring.Ecosystem:
      return (
        <Trans
          i18nKey="help.theory.ecosystem"
          values={{ vp }}
          components={{ eco: <EcosystemPill ecosystem={ecosystem!} inline /> }}
        />
      )
    case TheoryScoring.Quarter:
      return t(`help.theory.quarter.${quarter}`, {
        vp
      })
    case TheoryScoring.Theory:
      return <Trans i18nKey="help.theory.theories" values={{ vp }} components={pieceIcons()} />
    case TheoryScoring.GuideIcon:
      return <Trans i18nKey="help.theory.guides" values={{ vp }} components={{ icon: <TileIconLink icon="guide" /> }} />
    case TheoryScoring.Publication:
      return <Trans i18nKey="help.theory.publications" values={{ vp }} components={pieceIcons()} />
    case TheoryScoring.Emblematic:
      return <Trans i18nKey="help.theory.emblematic" values={{ vp }} components={{ icon: <TileIconLink icon="crown" /> }} />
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
        title={t('help.theory-deck')}
        subtitle={t('help.theory-deck.count', { count })}
        actions={<TheoryActions itemIndex={itemIndex} closeDialog={closeDialog} />}
      >
        <SheetSection title={t('help.theory-deck.when')}>
          <SheetLine icon={<SheetIcon src={theoryBackImage()} />}>{t('help.theory-deck.take')}</SheetLine>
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
      subtitle={`${t('help.theory.kind')} · ${theoryChapter(t, theory)} · ${t('help.theory.copies', { count: copies })}`}
      story={t('help.theory.story')}
      actions={<TheoryActions itemIndex={itemIndex} closeDialog={closeDialog} />}
    >
      <SheetSection title={t('help.at-the-end')}>
        <SheetLine
          icon={<SheetIcon src={theoryBackImage()} />}
          now={
            value !== undefined &&
            (owner === undefined || owner === me
              ? t('help.theory.now', { vp: value })
              : t('help.theory.now.other', { vp: value, player: ownerName }))
          }
        >
          {theoryRule(t, theory)}
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.theory.how')}>
        <SheetLine>
          <Trans
            i18nKey="help.theory.develop"
            components={{ darwin: pieceIcons().charles }}
          />
        </SheetLine>
        <SheetLine>{t('help.theory.max')}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
