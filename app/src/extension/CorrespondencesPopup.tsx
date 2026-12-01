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
      title={t('extension.correspondences.title')}
      subtitle={
        <Trans
          i18nKey="extension.correspondences.story"
          components={icons}
        />
      }
    >
      <SheetSection title={t('extension.correspondences.changes')}>
        <SheetLine icon={<img src={england} alt="" css={boardIconCss} />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.england"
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
              components={icons}
            />
          </span>
        </SheetLine>
        <SheetLine icon={<SheetIcon src={character} />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.send"
              components={icons}
            />
          </span>
        </SheetLine>
        <SheetLine icon={<SheetIcon src={darwin} round />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.darwin"
              components={icons}
            />
          </span>
        </SheetLine>
        <SheetLine icon={<SheetIcon src={classification} round />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.classifications"
              components={icons}
            />
          </span>
          <PieceGallery type={MaterialType.Classification} ids={getEnumValues(Classification)} scale={0.8} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={advancedPublication} />}>
          <span css={textCss}>
            <Trans
              i18nKey="extension.correspondences.publications"
              components={icons}
            />
          </span>
          <PieceGallery type={MaterialType.Publication} ids={getEnumValues(AdvancedPublication)} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
