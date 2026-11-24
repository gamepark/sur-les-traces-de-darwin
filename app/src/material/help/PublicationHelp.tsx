import { MaterialHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { AdvancedPublicationDescriptions, isAdvancedPublication } from '@gamepark/sur-les-traces-de-darwin/material/AdvancedPublication'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { BonusLines } from './ExpansionHelps'
import { ClassPill, EcosystemPill } from './LabelPills'
import { pieceIcons } from './PieceIcons'
import { PublicationRule, PublicationScoreRule } from './RuleLines'
import { SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/**
 * The help of a Publication, of the base game or advanced (Correspondances, see isAdvancedPublication): one sheet, the
 * same for all. An advanced one adds its VP, where it is taken and the bonus it gives.
 */
export const PublicationHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId<PlayerColor>()
  const owner = item.location?.type === LocationType.PublicationSpace ? (item.location.player as PlayerColor) : undefined
  const ownerName = usePlayerName(owner)
  const reader = owner ?? me
  const notebook = reader !== undefined ? new NotebookHelper(rules.game, reader) : undefined
  const id = item.id as number | undefined
  const advanced = isAdvancedPublication(id) ? AdvancedPublicationDescriptions[id] : undefined
  const slot = item.location?.type === LocationType.AdvancedPublicationSlot ? item.location.x : undefined
  const isClass = slot !== undefined && slot < 4
  const supply = rules.material(MaterialType.Publication).location(LocationType.PublicationSupply).length
  return (
    <SpecimenSheet
      title={advanced ? t('help.advanced-publication.title', 'Advanced Publication') : t('help.publication.title', 'Publication')}
      subtitle={
        advanced
          ? t('help.advanced-publication.vp', { defaultValue: '{vp} VP at the end of the game', vp: advanced.vp })
          : t('help.publication.supply', {
              defaultValue: '{count, plural, =0 {No Publication left on the board} one {# Publication left on the board} other {# Publications left on the board}}',
              count: supply
            })
      }
      badges={slot !== undefined && (isClass ? <ClassPill animalClass={slot + 1} /> : <EcosystemPill ecosystem={slot - 3} />)}
      story={t('help.publication.story', 'Your findings, published in the journals of the Royal Society of London.')}
    >
      {owner !== undefined && (
        <SheetSection
          title={owner === me ? t('help.in-my-notebook', 'In your notebook') : t('help.in-notebook', { defaultValue: 'In the notebook of {player}', player: ownerName })}
        >
          <SheetLine>{t('help.advanced-publication.score', { defaultValue: 'Publications: {vp} VP in all.', vp: new ScoreHelper(rules.game, owner).publicationsScore })}</SheetLine>
        </SheetSection>
      )}
      <SheetSection title={t('help.publication.write', 'Write a Publication')}>
        {advanced ? (
          <SheetLine>
            {slot === undefined ? (
              <Trans
                i18nKey="help.advanced-publication.first"
                defaults="Be the first to cover all 4 spaces of a class or an ecosystem in your notebook: take its Advanced Publication instead of a <pub/>."
                components={pieceIcons()}
              />
            ) : isClass ? (
              <Trans
                i18nKey="help.advanced-publication.class"
                defaults="Be the first to cover all 4 spaces <line/> of your notebook: take this Advanced Publication instead of a <pub/>."
                components={{ ...pieceIcons(), line: <ClassPill animalClass={slot + 1} inline /> }}
              />
            ) : (
              <Trans
                i18nKey="help.advanced-publication.ecosystem"
                defaults="Be the first to cover all 4 spaces <line/> of your notebook: take this Advanced Publication instead of a <pub/>."
                components={{ ...pieceIcons(), line: <EcosystemPill ecosystem={slot - 3} inline /> }}
              />
            )}
          </SheetLine>
        ) : (
          <PublicationRule now={notebook && owner === undefined && t('help.publication.count', { defaultValue: 'You wrote {count}.', count: notebook.publications.length })} />
        )}
      </SheetSection>
      {advanced && advanced.bonuses.length > 0 && (
        <SheetSection title={t('help.advanced-publication.bonus', 'When you take it')}>
          <BonusLines bonuses={advanced.bonuses} />
        </SheetSection>
      )}
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <PublicationScoreRule />
      </SheetSection>
    </SpecimenSheet>
  )
}
