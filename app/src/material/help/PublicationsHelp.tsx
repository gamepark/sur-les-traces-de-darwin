import { LocationHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { PieceGallery } from './PieceGallery'
import { SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/**
 * The Publications of a naturalist: in the notebook they lie in a single pile, one is seen at once. Here, all of them
 * side by side, the advanced ones of Correspondances after; hovered, a book grows, clicked, it opens its help (and the
 * back button of the help comes back here).
 */
export const PublicationsHelp: FC<LocationHelpProps> = ({ location }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const player = location.player as PlayerColor
  const me = usePlayerId<PlayerColor>()
  const name = usePlayerName(player)
  const books = (type: MaterialType) =>
    rules
      .material(type)
      .location(LocationType.PublicationSpace)
      .player(player)
      .getItems()
      .map((item) => item.id as number)
  const publications = books(MaterialType.Publication)
  const advanced = books(MaterialType.AdvancedPublication)
  const count = publications.length + advanced.length
  const vp = new ScoreHelper(rules.game, player).publicationsScore
  return (
    <SpecimenSheet
      title={t('help.publications.title', 'Publications')}
    >
      <SheetSection title={t('help.publications.written', 'Written')}>
        <SheetLine>
          {player === me
            ? t('help.publications.mine', {
                defaultValue: '{count, plural, one {You wrote # Publication: it scores {vp} VP at the end of the game.} other {You wrote # Publications: they score {vp} VP at the end of the game.}}',
                count,
                vp
              })
            : t('help.publications.theirs', {
                defaultValue:
                  '{count, plural, one {{player} wrote # Publication: it scores {vp} VP at the end of the game.} other {{player} wrote # Publications: they score {vp} VP at the end of the game.}}',
                count,
                vp,
                player: name
              })}
        </SheetLine>
        <SheetLine>{t('help.publications.click', 'Click a book to see its help.')}</SheetLine>
      </SheetSection>
      {publications.length > 0 && <PieceGallery type={MaterialType.Publication} ids={publications} scale={2.2} gap={0.4} zoom={false} />}
      {advanced.length > 0 && <PieceGallery type={MaterialType.AdvancedPublication} ids={advanced} scale={2.2} gap={0.4} zoom={false} />}
    </SpecimenSheet>
  )
}
