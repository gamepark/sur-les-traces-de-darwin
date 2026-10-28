import { css } from '@emotion/react'
import { PlayMoveButton } from '@gamepark/react-game'
import { getEnumValues, MaterialMoveBuilder } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { isCharacter, Tile, TileDescriptions } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { i18n as I18n } from 'i18next'
import { FC, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { className, ecosystemName } from '../material/help/labels'
import { animalFacts, characterFacts } from '../material/help/tileFacts'
import { frenchTileImages, tileImages } from '../material/TileImages'
import { entryCss, headerCss, issueCss, listCss, storyCss, summaryCss, tagsCss, toggleCss } from './viewer.css'
import displayMaterialHelp = MaterialMoveBuilder.displayMaterialHelp

type Kind = 'animals' | 'characters'
const languages = ['fr', 'en']

/** The tiles of the edition of a language: the French edition has its own print */
const editionImages = (lng: string) => (lng.startsWith('fr') ? frenchTileImages : tileImages)

/** What is missing for a tile in a language: its image, its name, its story (and the occupation of a character) */
const tileIssues = (i18n: I18n, lng: string, tile: Tile) => {
  const issues: string[] = []
  const exists = (key: string) => i18n.exists(key, { lng, fallbackLng: false })
  if (!editionImages(lng)[tile]) issues.push('image')
  if (!exists(`tile.${tile}.name`)) issues.push(`${lng} : nom`)
  if (!exists(`tile.${tile}.story`)) issues.push(`${lng} : histoire`)
  if (isCharacter(tile) && !exists(`tile.${tile}.occupation`)) issues.push(`${lng} : métier`)
  return issues
}

/**
 * The content of the tile viewer: the kind and language toggles, the count of issues, and one entry per tile with its
 * image (a click opens its help), its names, its descriptor and its story. English is the default text of the code.
 */
const TileViewerContent: FC<{ close: () => void }> = ({ close }) => {
  const { i18n } = useTranslation()
  const [kind, setKind] = useState<Kind>('animals')
  const [lng, setLng] = useState(i18n.language)
  const [loaded, setLoaded] = useState(i18n.language)

  // The texts of the other language are fetched on demand
  useEffect(() => {
    let cancelled = false
    i18n.loadLanguages(lng).then(() => !cancelled && setLoaded(lng))
    return () => {
      cancelled = true
    }
  }, [lng, i18n])

  const tiles = getEnumValues(Tile)
  const animals = tiles.filter((tile) => !isCharacter(tile))
  const characters = tiles.filter(isCharacter)
  const shown = kind === 'animals' ? animals : characters
  // English is written in the code as default texts: only the other languages are checked
  const issues = loaded === 'en' ? [] : shown.flatMap((tile) => tileIssues(i18n, loaded, tile))

  return (
    <>
      <div css={headerCss}>
        <h2>Tuiles</h2>
        <span css={toggleCss}>
          <button data-active={kind === 'animals'} onClick={() => setKind('animals')}>
            Animaux ({animals.length})
          </button>
          <button data-active={kind === 'characters'} onClick={() => setKind('characters')}>
            Personnages ({characters.length})
          </button>
        </span>
        <span css={toggleCss}>
          {languages.map((language) => (
            <button key={language} data-active={lng === language} onClick={() => setLng(language)}>
              {language}
            </button>
          ))}
        </span>
        <button onClick={close}>✕</button>
      </div>
      <p css={summaryCss} data-ok={issues.length === 0}>
        {issues.length ? `${issues.length} problème(s)` : 'Aucun problème'}
      </p>
      <div css={listCss}>
        {shown.map((tile) => (
          <TileEntry key={tile} tile={tile} lng={loaded} i18n={i18n} />
        ))}
      </div>
    </>
  )
}

const TileEntry: FC<{ tile: Tile; lng: string; i18n: I18n }> = ({ tile, lng, i18n }) => {
  const t = i18n.getFixedT(lng)
  const { ecosystem, animalClass, discovery, chart, survey, guides, emblematic, theory } = TileDescriptions[tile]
  const animal = animalFacts[tile]
  const character = characterFacts[tile]
  const issues = lng === 'en' ? [] : tileIssues(i18n, lng, tile)
  const tags = [
    ecosystem && ecosystemName(t, ecosystem),
    animalClass && className(t, animalClass),
    discovery && `${discovery} PV`,
    chart && 'Carte',
    survey && 'Boussole',
    guides && `${guides} guide${guides > 1 ? 's' : ''}`,
    emblematic && 'Emblématique',
    theory && 'Théorie'
  ].filter(Boolean)
  return (
    <div css={entryCss} data-issue={issues.length > 0}>
      <PlayMoveButton move={displayMaterialHelp(MaterialType.Tile, { id: tile })} transient css={imageButtonCss}>
        <img src={editionImages(lng)[tile]} alt="" css={imageCss} />
      </PlayMoveButton>
      <div>
        <h3>{t(`tile.${tile}.name`, animal?.name ?? character?.name ?? '')}</h3>
        <small>
          #{tile} · {Tile[tile]}
          {animal && ` · ${animal.latin} · ${animal.size}`}
          {character && ` · ${t(`tile.${tile}.occupation`, character.occupation)} · ${character.dates}`}
        </small>
        <div css={tagsCss}>
          {tags.map((tag) => (
            <span key={String(tag)}>{tag}</span>
          ))}
        </div>
        <p css={storyCss}>{t(`tile.${tile}.story`, animal?.story ?? character?.story ?? '')}</p>
        {issues.length > 0 && <p css={issueCss}>Manque : {issues.join(', ')}</p>}
      </div>
    </div>
  )
}

/* The dialog dresses every button: undone, the button is the bare tile image */
const imageButtonCss = css`
  && {
    align-self: start;
    width: 6em;
    height: 6em;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0.3em;
    background: none;
    box-shadow: 0 0.05em 0.15em rgba(60, 38, 10, 0.35);
    overflow: hidden;
    cursor: pointer;
  }
`

const imageCss = css`
  && {
    display: block;
    width: 100%;
    height: 100%;
    top: 0;
  }
`

export default TileViewerContent
