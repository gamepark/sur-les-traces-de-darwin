import { MaterialHelpProps, usePlayerId, usePlayerName } from '@gamepark/react-game'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { MAX_CHARACTERS, MAX_THEORIES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import character from '../../images/icons/character.jpg'
import guideIcon from '../../images/icons/guide-icon.jpg'
import chart from '../../images/icons/chart.webp'
import theoryBack from '../../images/theories/theory-back.webp'
import publication from '../../images/tokens/publication-1.webp'
import { HelpLink, PieceLink, TopicLink } from './HelpLink'
import { HelpTopic, NotebookReminder, reminderHelp } from './helpTopics'
import { SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/** The help of a naturalist's notebook: what goes where, and the reminders printed at its foot */
export const NotebookHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const player = item.location?.player as PlayerColor
  const me = usePlayerId<PlayerColor>()
  const name = usePlayerName(player)
  return (
    <SpecimenSheet
      title={player === me ? t('help.notebook.mine', 'Your notebook') : t('help.notebook.other', { defaultValue: 'The notebook of {player}', player: name })}
      story={t('help.notebook.story', 'Darwin filled notebook after notebook during the voyage: the seeds of On the Origin of Species.')}
    >
      <SheetSection title={t('help.notebook.grid', 'The animals')}>
        <SheetLine>
          <Trans
            i18nKey="help.notebook.spaces"
            defaults="16 spaces: one column per <eco>ecosystem</eco>, one row per <cls>class</cls>. A studied animal goes on its space; on an occupied space it covers the animal there."
            components={{ eco: <TopicLink topic={HelpTopic.Ecosystems} />, cls: <TopicLink topic={HelpTopic.AnimalClasses} /> }}
          />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={publication} />}>
          <Trans
            i18nKey="help.notebook.publication"
            defaults="A full row or column writes a <piece>Publication</piece>, laid on the book at the top left: see the reminder <reminder>Publications</reminder>."
            components={{ piece: <PieceLink type={MaterialType.Publication} id={1} />, reminder: <HelpLink move={reminderHelp(player, NotebookReminder.Publication)} /> }}
          />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.notebook.sides', 'Along the edges')}>
        <SheetLine icon={<SheetIcon src={character} round />}>{t('help.notebook.characters', { defaultValue: 'On the left, the characters who inspired you: {max} at most.', max: MAX_CHARACTERS })}</SheetLine>
        <SheetLine icon={<SheetIcon src={theoryBack} />}>
          {t('help.notebook.theories', { defaultValue: 'On the right, your Theories: {max} at most.', max: MAX_THEORIES })}
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.notebook.reminders', 'At the foot of the notebook')}>
        <SheetLine icon={<SheetIcon src={guideIcon} oval />}>
          <Trans i18nKey="help.notebook.guides" defaults="Your Guides, and the reminder <reminder>Using a Guide</reminder>." components={{ reminder: <HelpLink move={reminderHelp(player, NotebookReminder.Guides)} /> }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={chart} />}>
          <Trans i18nKey="help.notebook.chart" defaults="Your Compasses, and the reminder <reminder>Charting</reminder>." components={{ reminder: <HelpLink move={reminderHelp(player, NotebookReminder.Chart)} /> }} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
