import { css } from '@emotion/react'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { AdvancedPublication } from '@gamepark/sur-les-traces-de-darwin/material/AdvancedPublication'
import { Classification } from '@gamepark/sur-les-traces-de-darwin/material/Classification'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { expansionTiles, isCharacter } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { getEnumValues } from '@gamepark/rules-api'
import england from '../images/boards/england.jpg'
import character from '../images/icons/character.jpg'
import classification from '../images/icons/classification.webp'
import envelope from '../images/icons/envelope.webp'
import darwin from '../images/tokens/darwin.webp'
import advancedPublication from '../images/tokens/advanced-publication-1.webp'
import { SheetIcon, SheetLine, SheetSection, SpecimenSheet } from '../material/help/SpecimenSheet'
import { pieceIcons } from '../material/help/PieceIcons'
import { PieceGallery } from '../material/help/PieceGallery'

/* The England board is tall: its line shows a square of it, as the other icons of the line */
const boardIconCss = css`
  && {
    width: 1.3em;
    height: 1.3em;
    top: 0;
    object-fit: cover;
    object-position: top;
    border-radius: 0.15em;
    vertical-align: middle;
  }
`

/* Wider than a help, for the new pieces: the sentences keep a length that reads well, the pieces take the whole width */
const wideCss = css`
  max-width: none;
  /* The same room on both sides */
  padding: 0 0.6em;
`

/* A sentence of the sheet, over the whole width as its pieces */
const textCss = css`
  display: block;
`

/** The pieces drawn in the sentences, each one opening its help over this window */
const icons = { ...pieceIcons(), i: <em /> }

const newAnimals = expansionTiles.filter((tile) => !isCharacter(tile))
const characters = expansionTiles.filter(isCharacter)

/** The window shown when a game with the Correspondances expansion starts: what the expansion changes */
export const CorrespondencesPopup: FC = () => {
  const { t } = useTranslation()
  return (
    <SpecimenSheet
      css={wideCss}
      title={t('extension.correspondences.title', 'Correspondence expansion')}
      subtitle={
        <Trans
          i18nKey="extension.correspondences.story"
          defaults="1856: back in England, Darwin writes <i>On the Origin of Species</i> and corresponds with the scientists of his time."
          components={icons}
        />
      }
    >
      <SheetSection title={t('extension.correspondences.changes', 'What changes')}>
        <SheetLine icon={<img src={england} alt="" css={boardIconCss} />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.england"
              defaults="<b>The England board</b>, left of the Journey board, holds 2 piles of Animals and 2 piles of Characters. The Characters are no longer in the draw pile: you only find them here. 16 new Animals join the draw pile."
              components={icons}
            />
          </span>
          <PieceGallery type={MaterialType.Tile} ids={newAnimals} scale={0.85} spread />
          <PieceGallery type={MaterialType.Tile} ids={characters} scale={0.85} spread />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={envelope} />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.envelopes"
              defaults="<b>The Envelopes</b> <env/>: some tiles, Advanced Publications and spaces of the Darwin token give you some."
              components={icons}
            />
          </span>
        </SheetLine>
        <SheetLine icon={<SheetIcon src={character} />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.send"
              defaults="<b>Send a Correspondence</b>: once per turn, before you take a tile or after the Voyage of the Beagle, spend 2 <env/> for a Character or 3 <env/> for an Animal on top of a pile. It joins your notebook with its bonus."
              components={icons}
            />
          </span>
        </SheetLine>
        <SheetLine icon={<SheetIcon src={darwin} round />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.darwin"
              defaults="<b>The Darwin token</b> belongs to no one and no longer gives VP. Each crown moves it one space forward on the England board: you gain what is drawn on its new space."
              components={icons}
            />
          </span>
        </SheetLine>
        <SheetLine icon={<SheetIcon src={classification} round />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.classifications"
              defaults="<b>The Classifications</b> <cls/> are drawn from the bag and placed on a space of your notebook. Cover that space with a tile to flip it: 2 VP at the end of the game."
              components={icons}
            />
          </span>
          <PieceGallery type={MaterialType.Classification} ids={getEnumValues(Classification)} scale={0.8} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={advancedPublication} />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.publications"
              defaults="<b>The Advanced Publications</b>: the first to complete a row or a column takes its book instead of a Publication. It gives its VP, and sometimes a bonus."
              components={icons}
            />
          </span>
          <PieceGallery type={MaterialType.AdvancedPublication} ids={getEnumValues(AdvancedPublication)} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
