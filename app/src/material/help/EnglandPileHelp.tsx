import { LocationHelpProps, useRules } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { correspondenceCost } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/EnglandHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { PieceGallery } from './PieceGallery'
import { pieceIcons } from './PieceIcons'
import { SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/**
 * A pile of the England board: only its top tile is known, the others lie face down. The help shows the top tile (a
 * click opens its help, the back button comes back here), how many are left under it, and what it costs to take it.
 */
export const EnglandPileHelp: FC<LocationHelpProps> = ({ location }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const characters = location.type === LocationType.EnglandCharacterPile
  const pile = rules.material(MaterialType.Tile).location((l) => l.type === location.type && l.id === location.id)
  const top = pile.getItems().find((item) => item.id !== undefined)
  const hidden = pile.length - (top ? 1 : 0)
  const cost = correspondenceCost(location.type as LocationType)
  return (
    <SpecimenSheet
      title={characters ? t('help.pile.characters', 'Characters of England') : t('help.pile.animals', 'Animals of England')}
      subtitle={t('help.pile.hidden', {
        defaultValue: '{count, plural, =0 {Nothing left under it.} one {# tile face down under it: no one knows it.} other {# tiles face down under it: no one knows them.}}',
        count: hidden
      })}
    >
      {top && <PieceGallery type={MaterialType.Tile} ids={[top.id as number]} scale={3} zoom={false} />}
      <SheetSection title={t('help.england.correspondence', 'Send a Correspondence')}>
        <SheetLine>
          {characters ? (
            <Trans i18nKey="help.correspondence.character" defaults="<b>A Character</b>, on a bottom pile: {cost} <env/>. You gain its bonus at once." values={{ cost }} components={pieceIcons()} />
          ) : (
            <Trans
              i18nKey="help.correspondence.animal"
              defaults="<b>An Animal</b>, on a top pile: {cost} <env/>. It goes on its space of your notebook and you gain its bonus, as when you study it."
              values={{ cost }}
              components={pieceIcons()}
            />
          )}
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
