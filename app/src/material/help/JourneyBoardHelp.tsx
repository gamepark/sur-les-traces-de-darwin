import { useRules } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import theoryBack from '../../images/theories/theory-back.webp'
import guideIcon from '../../images/icons/guide-icon.jpg'
import beagle from '../../images/tokens/beagle.webp'
import compass from '../../images/tokens/compass.webp'
import publication from '../../images/tokens/publication-1.webp'
import { PieceLink, TopicLink } from './HelpLink'
import { HelpTopic } from './helpTopics'
import { SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/** The help of the Journey board: the voyage of the Beagle, the Theories, the supplies, the end of the game */
export const JourneyBoardHelp: FC = () => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const tiles = rules.material(MaterialType.Tile).location(LocationType.TileDeck).length
  return (
    <SpecimenSheet
      title={t('help.journey.title', 'The Journey board')}
      subtitle={t('help.journey.subtitle', 'The voyage of HMS Beagle, 1831-1836')}
      story={t('help.journey.story', 'Five years around the world: South America, the Galápagos, Tahiti, New Zealand, Australia, then home to Falmouth.')}
    >
      <SheetSection title={t('help.journey.voyage', 'The voyage')}>
        <SheetLine icon={<SheetIcon src={beagle} />}>
          <Trans
            i18nKey="help.journey.facing"
            defaults="9 tiles lie on the board. On your turn, take one of the 3 facing the <beagle>Beagle</beagle>, in the row or column in front of it: study an animal or take inspiration from a character."
            components={{ beagle: <PieceLink type={MaterialType.Beagle} /> }}
          />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>
          {t('help.journey.sail', 'Then the Beagle sails forward, following the arrows, as many spaces as the distance of the tile you took: 1, 2 or 3.')}
        </SheetLine>
        <SheetLine icon={<SheetIcon src={guideIcon} oval />}>
          <Trans
            i18nKey="help.journey.guide"
            defaults="Before that, a <guide>Guide</guide> lets you Sail it one space back or forward, or Probe the 3 facing tiles."
            components={{ guide: <PieceLink type={MaterialType.Guide} id={1} /> }}
          />
        </SheetLine>
        <SheetLine>
          <Trans
            i18nKey="help.journey.tiles"
            defaults="A tile from the draw pile then fills the empty space. Read the <icons>icons of the tiles</icons> to know what they bring."
            components={{ icons: <TopicLink topic={HelpTopic.TileIcons} /> }}
          />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.journey.theories', 'On the scroll')}>
        <SheetLine icon={<SheetIcon src={theoryBack} />}>
          <Trans
            i18nKey="help.journey.theories.text"
            defaults="Two face-down draw piles of <theory>Theories</theory> and 3 on display. When you develop a Theory, take one on display or from the top of a pile."
            components={{ theory: <PieceLink type={MaterialType.Theory} /> }}
          />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.journey.supplies', 'The supplies')}>
        <SheetLine icon={<SheetIcon src={guideIcon} oval />}>
          <Trans i18nKey="help.journey.supply.guides" defaults="In the medallion, the <piece>Guides</piece> to hire." components={{ piece: <PieceLink type={MaterialType.Guide} id={1} /> }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={publication} />}>
          <Trans i18nKey="help.journey.supply.publications" defaults="On the book, the <piece>Publications</piece> to write." components={{ piece: <PieceLink type={MaterialType.Publication} id={1} /> }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={compass} />}>
          <Trans i18nKey="help.journey.supply.compasses" defaults="In the compass, the <piece>Compasses</piece> to take." components={{ piece: <PieceLink type={MaterialType.Compass} /> }} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.journey.end', 'End of the game')}>
        <SheetLine now={t('help.tile-deck.count', { defaultValue: '{count, plural, =0 {No tile left} one {# tile left} other {# tiles left}}', count: tiles })}>
          {t('help.journey.end.text', 'The game ends when the last tile of the draw pile is placed on the board: each naturalist has then studied or been inspired 12 times.')}
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
