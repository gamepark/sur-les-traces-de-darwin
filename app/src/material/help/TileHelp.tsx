import { getEnumValues } from '@gamepark/rules-api'
import { MaterialHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory, TheoryDescriptions, TheoryScoring } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { isCharacter, Tile, TileDescriptions } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { MAX_CHARACTERS, MAX_COMPASSES, MAX_GUIDES, MAX_THEORIES, NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, ReactNode } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { discoveryIcons } from './discoveryIcons'
import emblematicIcon from '../../images/icons/emblematic.webp'
import guideSymbol from '../../images/icons/guide-icon.jpg'
import { theoryBackImage } from '../backImages'
import { isCorrespondences } from '../../expansion'
import { ExpansionTileLines } from './ExpansionHelps'
import { TileActions } from './HelpActions'
import { InlineImage } from './InlineImage'
import { pieceIcons } from './PieceIcons'
import { ChartRule, CompassLink } from './RuleLines'
import { TileIconLink } from './TileIconLink'
import { ChapterLink, ChapterList, PieceLink, TopicLink } from './HelpLink'
import { HelpTopic } from './helpTopics'
import { theoryChapter } from './labels'
import { ClassPill, EcosystemPill } from './LabelPills'
import { SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'
import { animalFacts, characterFacts } from './tileFacts'

/** The help of an Animal or a Character tile: what it brings now, what it is worth at the end, what it changes for me */
export const TileHelp: FC<MaterialHelpProps> = ({ item, itemIndex, closeDialog }) => {
  const tile = item.id as Tile | undefined
  if (tile === undefined) return isEnglandPile(item.location?.type) ? <FaceDownPileTileHelp /> : <HiddenTileHelp />
  const actions = <TileActions itemIndex={itemIndex} character={isCharacter(tile)} closeDialog={closeDialog} />
  return isCharacter(tile) ? (
    <CharacterHelp tile={tile} owner={item.location?.player} actions={actions} />
  ) : (
    <AnimalHelp tile={tile} location={item.location} actions={actions} />
  )
}

const isEnglandPile = (type?: LocationType) => type === LocationType.EnglandCharacterPile || type === LocationType.EnglandAnimalPile

/** Correspondances: a tile under the top of a pile of the England board lies face down until the end of the turn */
const FaceDownPileTileHelp: FC = () => {
  const { t } = useTranslation()
  return (
    <SpecimenSheet title={t('help.pile-tile', 'A face-down tile')}>
      <SheetSection title={t('help.tile-deck.when', 'During the game')}>
        <SheetLine>
          {t('help.pile-tile.text', 'The tiles under the top of a pile lie face down. The one left on top by a Correspondence is turned face up at the end of the turn.')}
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

const HiddenTileHelp: FC = () => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const count = rules.material(MaterialType.Tile).location(LocationType.TileDeck).length
  return (
    <SpecimenSheet title={t('help.tile-deck', 'The tile draw pile')} subtitle={t('help.tile-deck.count', { defaultValue: '{count, plural, =0 {No tile left} one {# tile left} other {# tiles left}}', count })}>
      <SheetSection title={t('help.tile-deck.when', 'During the game')}>
        <SheetLine>{t('help.tile-deck.text', 'After each turn, a tile of the draw pile fills the empty space of the Journey board. The game ends when its last tile is placed on the board.')}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

const DarwinOwner: FC<{ owner: PlayerColor }> = ({ owner }) => {
  const { t } = useTranslation()
  const name = usePlayerName(owner)
  return <>{t('help.darwin.taken', { defaultValue: '{player} has it: it will come to you.', player: name })}</>
}

/** The words of a help that open another help */
const links = () => ({ ...pieceIcons(), icons: <TopicLink topic={HelpTopic.TileIcons} /> })
/** The line shows the Guide on its left: the sentence names it, as a link */
const guideLink = () => ({ piece: <PieceLink type={MaterialType.Guide} id={1} /> })

type AnimalLocation = { type?: number; player?: number; x?: number; y?: number; z?: number }

const AnimalHelp: FC<{ tile: Tile; location?: AnimalLocation; actions: ReactNode }> = ({ tile, location, actions }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId<PlayerColor>()
  const owner = location?.type === LocationType.AnimalSpace ? (location.player as PlayerColor) : undefined
  const ownerName = usePlayerName(owner)
  const facts = animalFacts[tile]!
  const { ecosystem, animalClass, discovery, chart: isChart, survey, guides, emblematic } = TileDescriptions[tile]
  const x = ecosystem! - 1
  const y = animalClass! - 1
  const reader = owner ?? me
  const notebook = reader !== undefined ? new NotebookHelper(rules.game, reader) : undefined
  const darwinOwner = rules.material(MaterialType.DarwinToken).getItem()?.location.player as PlayerColor | undefined
  const onBoard = location?.type === LocationType.JourneySpace
  /** On the board or on a pile of England: it can still be taken */
  const takeable = owner === undefined
  const covered = owner !== undefined && notebook !== undefined && notebook.animals.filter((other) => other.location.x === x && other.location.y === y && other.location.z! > (location?.z ?? 0)).length > 0

  // What the tile would cover in my notebook
  const occupants = onBoard && notebook ? notebook.animals.filter<Tile>((other) => other.location.x === x && other.location.y === y) : undefined
  const top = occupants?.length ? occupants.getItems<Tile>().reduce((a, b) => (b.location.z! > a.location.z! ? b : a)).id : undefined
  const topDiscovery = top !== undefined ? TileDescriptions[top].discovery : undefined
  const completesRow = onBoard && notebook && !top && [0, 1, 2, 3].every((col) => col === x || notebook.countSpace(col, y) > 0)
  const completesColumn = onBoard && notebook && !top && [0, 1, 2, 3].every((row) => row === y || notebook.countSpace(x, row) > 0)

  // The Theories of the reader this animal counts for
  const quarterOf = (theory: Theory) => {
    const q = TheoryDescriptions[theory].quarter!
    return (q === 1 || q === 2) === y < 2 && (q === 1 || q === 3) === x < 2
  }
  // The 3 Theories this animal counts for, even covered: its ecosystem, its class, its quarter of the notebook
  const animalTheories = getEnumValues(Theory).filter((theory) => {
    const { scoring, animalClass: c, ecosystem: e } = TheoryDescriptions[theory]
    if (scoring === TheoryScoring.AnimalClass) return c === animalClass
    if (scoring === TheoryScoring.Ecosystem) return e === ecosystem
    return scoring === TheoryScoring.Quarter && quarterOf(theory)
  })
  const counting = notebook?.theories.getItems<Theory>().map((theory) => theory.id).filter((theory, index, all) => all.indexOf(theory) === index).filter((theory) => {
    const { scoring, animalClass: c, ecosystem: e } = TheoryDescriptions[theory]
    if (scoring === TheoryScoring.AnimalClass) return c === animalClass
    if (scoring === TheoryScoring.Ecosystem) return e === ecosystem
    if (scoring === TheoryScoring.Quarter) return quarterOf(theory)
    if (scoring === TheoryScoring.Emblematic) return emblematic && !covered
    if (scoring === TheoryScoring.GuideIcon) return !!guides && !covered
    return false
  })

  const name = t(`tile.${tile}.name`, facts.name)
  const pills = { eco: <EcosystemPill ecosystem={ecosystem!} inline />, cls: <ClassPill animalClass={animalClass!} inline /> }
  return (
    <SpecimenSheet
      title={name}
      subtitle={`${facts.latin} · ${facts.size}`}
      story={t(`tile.${tile}.story`, facts.story)}
      actions={actions}
      badges={
        <>
          <EcosystemPill ecosystem={ecosystem!} />
          <ClassPill animalClass={animalClass!} />
        </>
      }
    >
      {owner !== undefined && (
        <SheetSection title={owner === me ? t('help.in-my-notebook', 'In your notebook') : t('help.in-notebook', { defaultValue: 'In the notebook of {player}', player: ownerName })}>
          {covered ? (
            <SheetLine>
              <Trans
                i18nKey="help.covered"
                defaults="Covered by another animal: its VP and its icons no longer count, but it still counts for its 3 <theory/>: <chapters/>."
                components={{ ...links(), chapters: <ChapterList theories={animalTheories} /> }}
              />
            </SheetLine>
          ) : (
            <SheetLine>{t('help.visible', 'On top of its space: everything printed on it counts.')}</SheetLine>
          )}
        </SheetSection>
      )}
      {/* What the tile gives is told wherever it lies, in a notebook as on the board; what it would give you, only while it can be taken */}
      <SheetSection title={t('help.when-studied', 'When it is studied')}>
        {survey && (
          <SheetLine
            now={takeable && notebook && (notebook.compassCount >= MAX_COMPASSES ? t('help.compass.full', 'You already have 5: you take none.') : t('help.compass.now', { defaultValue: 'You will have {count} of 5.', count: notebook.compassCount + 1 }))}
          >
            <Trans i18nKey="help.survey" defaults="Take a <compass/>." components={links()} />
          </SheetLine>
        )}
        {!!guides && (
          <SheetLine
            icon={<SheetIcon src={guideSymbol} oval />}
            now={takeable && notebook && (notebook.guides.length >= MAX_GUIDES ? t('help.guide.full', 'You already have 2: you hire none.') : t('help.guide.now', { defaultValue: 'You will have {count} of 2.', count: notebook.guides.length + 1 }))}
          >
            <Trans i18nKey="help.hire-guide" defaults="Hire a <piece>Guide</piece>: later, it lets you Sail or Probe." components={guideLink()} />
          </SheetLine>
        )}
        <ExpansionTileLines tile={tile} />
        {emblematic && !isCorrespondences(rules) && (
          <SheetLine now={takeable && me !== undefined && darwinOwner !== undefined && (darwinOwner === me ? t('help.darwin.mine', 'You already have it.') : <DarwinOwner owner={darwinOwner} />)}>
            <Trans i18nKey="help.emblematic" defaults="<icons>Emblematic animal</icons>: take the <darwin/>." components={links()} />
          </SheetLine>
        )}
        {onBoard && notebook && top !== undefined && (
          <SheetLine
            icon={<SheetIcon src={theoryBackImage()} />}
            now={topDiscovery ? t('help.covers.vp', { defaultValue: '{animal} will lose its {vp} VP.', animal: t(`tile.${top}.name`, animalFacts[top]!.name), vp: topDiscovery }) : undefined}
          >
            <Trans
              i18nKey="help.covers"
              defaults="Your space <eco/> <cls/> already holds the <animal>{animal}</animal>: it covers it and you develop a Theory."
              values={{ animal: t(`tile.${top}.name`, animalFacts[top]!.name) }}
              components={{ ...pills, animal: <PieceLink type={MaterialType.Tile} id={top} /> }}
            />
          </SheetLine>
        )}
        {onBoard && notebook && top === undefined && (completesRow || completesColumn) && (
          <SheetLine>
            <Trans i18nKey="help.publication.now" defaults="It completes a line of your notebook: you write a <pub/>." components={links()} />
          </SheetLine>
        )}
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        {!!discovery && (
          <SheetLine icon={<SheetIcon src={discoveryIcons[discovery]} />}>
            {t('help.discovery', 'You score these VP, as long as it is not covered.')}
          </SheetLine>
        )}
        {isChart && <ChartRule now={notebook && <Trans i18nKey="help.chart.now" defaults="You have {count} <compass/>." values={{ count: notebook.compassCount }} components={{ compass: <CompassLink /> }} />} />}
        {emblematic && <SheetLine icon={<SheetIcon src={emblematicIcon} />}><Trans i18nKey="help.emblematic.end" defaults="Counts for <chapter/> (emblematic animals) while it is visible." components={{ chapter: <ChapterLink theory={Theory.Conclusion} /> }} /></SheetLine>}
        <SheetLine
          icon={<SheetIcon src={theoryBackImage()} />}
          now={counting?.length ? t('help.theories.now', { defaultValue: 'You have: {chapters}.', chapters: counting.map((theory) => theoryChapter(t, theory)).join(', ') }) : undefined}
        >
          <Trans i18nKey="help.theories" defaults="Even covered, it counts for: <chapters/>." components={{ chapters: <ChapterList theories={animalTheories} /> }} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

const CharacterHelp: FC<{ tile: Tile; owner?: number; actions: ReactNode }> = ({ tile, owner, actions }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId<PlayerColor>()
  const facts = characterFacts[tile]!
  const { theory, guides, survey, chart: isChart, discovery } = TileDescriptions[tile]
  const notebook = me !== undefined && owner === undefined ? new NotebookHelper(rules.game, me) : undefined
  const tooMany = notebook !== undefined && notebook.characters.length >= MAX_CHARACTERS
  return (
    <SpecimenSheet
      title={facts.name}
      subtitle={`${t(`tile.${tile}.occupation`, facts.occupation)} · ${facts.dates}`}
      story={t(`tile.${tile}.story`, facts.story)}
      actions={actions}
    >
      <SheetSection title={t('help.rule', 'Rule')}>
        <SheetLine now={tooMany ? t('help.characters.full', 'You were already inspired by 3 characters: you cannot take this one.') : undefined}>
          {t('help.character.limit', 'A player can only be inspired by 3 characters at most.')}
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.when-inspired', 'When it inspires a naturalist')}>
        <ExpansionTileLines tile={tile} />
        {theory && (
          <SheetLine now={notebook && notebook.theories.length >= MAX_THEORIES ? t('help.theory.full', 'You will have 7: you will return one.') : undefined}>
            <Trans i18nKey="help.take-theory" defaults="Take a <theory/>, on display or from the top of a draw pile." components={links()} />
          </SheetLine>
        )}
        {survey && (
          <SheetLine now={notebook && notebook.compassCount >= MAX_COMPASSES ? t('help.compass.full', 'You already have 5: you take none.') : undefined}>
            <Trans i18nKey="help.survey" defaults="Take a <compass/>." components={links()} />
          </SheetLine>
        )}
        {!!guides && (
          <SheetLine
            icon={<SheetIcon src={guideSymbol} oval />}
            now={notebook && (notebook.guides.length >= MAX_GUIDES ? t('help.guide.full', 'You already have 2: you hire none.') : t('help.guide.now', { defaultValue: 'You will have {count} of 2.', count: Math.min(MAX_GUIDES, notebook.guides.length + guides) }))}
          >
            {guides > 1 ? <Trans i18nKey="help.hire-guides" defaults="Hire 2 <piece>Guides</piece>." components={guideLink()} /> : <Trans i18nKey="help.hire-guide" defaults="Hire a <piece>Guide</piece>: later, it lets you Sail or Probe." components={guideLink()} />}
          </SheetLine>
        )}
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        {isChart && <ChartRule />}
        {!!discovery && (
          <SheetLine>
            <Trans i18nKey="help.character.vp" defaults="You score <vp/>." components={{ vp: <InlineImage src={discoveryIcons[discovery]} /> }} />
          </SheetLine>
        )}
        {!!guides && <SheetLine><Trans i18nKey="help.guide-icon" defaults="Each <icon/> counts for <chapter/>." components={{ icon: <TileIconLink icon="guide" />, chapter: <ChapterLink theory={Theory.MorphologyAndEmbryology} /> }} /></SheetLine>}
      </SheetSection>
    </SpecimenSheet>
  )
}
