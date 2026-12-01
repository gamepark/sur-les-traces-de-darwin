import { useRules } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { pieceIcons } from './PieceIcons'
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
      title={t('help.journey.title')}
      subtitle={t('help.journey.subtitle')}
      story={t('help.journey.story')}
    >
      <SheetSection title={t('help.journey.voyage')}>
        <SheetLine icon={<SheetIcon src={beagle} />}>
          <Trans
            i18nKey="help.journey.facing"
            components={{ beagle: <PieceLink type={MaterialType.Beagle} /> }}
          />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>
          {t('help.journey.sail')}
        </SheetLine>
        <SheetLine icon={<SheetIcon src={guideIcon} oval />}>
          <Trans
            i18nKey="help.journey.guide"
            components={{ guide: <PieceLink type={MaterialType.Guide} id={1} /> }}
          />
        </SheetLine>
        <SheetLine>
          <Trans
            i18nKey="help.journey.tiles"
            components={{ icons: <TopicLink topic={HelpTopic.TileIcons} /> }}
          />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.journey.theories')}>
        <SheetLine>
          <Trans
            i18nKey="help.journey.theories.text"
            components={pieceIcons()}
          />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.journey.supplies')}>
        <SheetLine icon={<SheetIcon src={guideIcon} oval />}>
          <Trans i18nKey="help.journey.supply.guides" components={{ piece: <PieceLink type={MaterialType.Guide} id={1} /> }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={publication} />}>
          <Trans i18nKey="help.journey.supply.publications" components={{ piece: <PieceLink type={MaterialType.Publication} id={1} /> }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={compass} />}>
          <Trans i18nKey="help.journey.supply.compasses" components={{ piece: <PieceLink type={MaterialType.Compass} /> }} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.journey.end')}>
        <SheetLine now={t('help.tile-deck.count', { count: tiles })}>
          {t('help.journey.end.text')}
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
