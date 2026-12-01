import { MaterialHelpProps, usePlayerId, usePlayerName } from '@gamepark/react-game'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { MAX_CHARACTERS, MAX_THEORIES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import character from '../../images/icons/character.jpg'
import { pieceIcons } from './PieceIcons'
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
      title={player === me ? t('help.notebook.mine') : t('help.notebook.other', { player: name })}
      story={t('help.notebook.story')}
    >
      <SheetSection title={t('help.notebook.grid')}>
        <SheetLine>
          <Trans
            i18nKey="help.notebook.spaces"
            components={{ eco: <TopicLink topic={HelpTopic.Ecosystems} />, cls: <TopicLink topic={HelpTopic.AnimalClasses} /> }}
          />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={publication} />}>
          <Trans
            i18nKey="help.notebook.publication"
            components={{ piece: <PieceLink type={MaterialType.Publication} id={1} />, reminder: <HelpLink move={reminderHelp(player, NotebookReminder.Publication)} /> }}
          />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.notebook.sides')}>
        <SheetLine icon={<SheetIcon src={character} round />}>{t('help.notebook.characters', { max: MAX_CHARACTERS })}</SheetLine>
        <SheetLine>
          <Trans i18nKey="help.notebook.theories" values={{ max: MAX_THEORIES }} components={pieceIcons()} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.notebook.reminders')}>
        <SheetLine>
          <Trans
            i18nKey="help.notebook.guides"
            components={{ ...pieceIcons(), reminder: <HelpLink move={reminderHelp(player, NotebookReminder.Guides)} /> }}
          />
        </SheetLine>
        <SheetLine>
          <Trans
            i18nKey="help.notebook.chart"
            components={{ ...pieceIcons(), reminder: <HelpLink move={reminderHelp(player, NotebookReminder.Chart)} /> }}
          />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
