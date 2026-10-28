import { css } from '@emotion/react'
import { TokenDescription, useMaterialDescription, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { SheetSection } from './SpecimenSheet'

/**
 * Every Publication of a naturalist's pile, side by side: in the notebook they lie in a single pile, one is seen at once.
 * The images are read from the material description (importing it here would be circular, it imports the helps).
 */
export const PublicationShelf: FC<{ player: PlayerColor }> = ({ player }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId<PlayerColor>()
  const name = usePlayerName(player)
  const description = useMaterialDescription(MaterialType.Publication) as TokenDescription | undefined
  const books = rules.material(MaterialType.Publication).location(LocationType.PublicationSpace).player(player).getItems()
  if (!books.length) return null
  const images = (description?.images ?? {}) as Record<number, string>
  return (
    <SheetSection
      title={
        player === me
          ? t('help.publication.mine', { defaultValue: '{count, plural, one {Your Publication} other {Your # Publications}}', count: books.length })
          : t('help.publication.theirs', { defaultValue: '{count, plural, one {The Publication of {player}} other {The # Publications of {player}}}', count: books.length, player: name })
      }
    >
      <div css={shelfCss}>
        {books.map((book, index) => (
          <img key={index} src={images[book.id as number]} alt="" css={bookCss} />
        ))}
      </div>
    </SheetSection>
  )
}

const shelfCss = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5em;
  margin: 0.3em 0 0.2em;
`

/* The framework shrinks the images of a help text: && passes it */
const bookCss = css`
  && {
    width: 5.5em;
    height: auto;
    top: 0;
  }
`
