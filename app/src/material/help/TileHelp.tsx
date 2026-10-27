import { MaterialHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory, TheoryDescriptions, TheoryScoring } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { isCharacter, Tile, TileDescriptions } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { MAX_CHARACTERS, MAX_COMPASSES, MAX_GUIDES, MAX_THEORIES, NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { PUBLICATION_VP } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, ReactNode } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import chart from '../../images/icons/chart.webp'
import guideIcon from '../../images/icons/guide-icon.jpg'
import { discoveryIcons } from './discoveryIcons'
import emblematicIcon from '../../images/icons/emblematic.webp'
import theoryBack from '../../images/theories/theory-back.webp'
import compass from '../../images/tokens/compass.webp'
import darwin from '../../images/tokens/darwin.webp'
import guide from '../../images/tokens/guide-1.jpg'
import publication from '../../images/tokens/publication-1.webp'
import { TileActions } from './HelpActions'
import { ChapterLink, PieceLink, TopicLink } from './HelpLink'
import { HelpTopic } from './helpTopics'
import { className, ecosystemName, theoryChapter } from './labels'
import { ClassIcon, EcosystemIcon } from './LabelIcons'
import { Badge, SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'
import { animalFacts, characterFacts } from './tileFacts'

/** The help of an Animal or a Character tile: what it brings now, what it is worth at the end, what it changes for me */
export const TileHelp: FC<MaterialHelpProps> = ({ item, itemIndex, closeDialog }) => {
  const tile = item.id as Tile | undefined
  if (tile === undefined) return <HiddenTileHelp />
  const actions = <TileActions itemIndex={itemIndex} character={isCharacter(tile)} closeDialog={closeDialog} />
  return isCharacter(tile) ? (
    <CharacterHelp tile={tile} owner={item.location?.player} actions={actions} />
  ) : (
    <AnimalHelp tile={tile} location={item.location} actions={actions} />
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
const links = { compass: <PieceLink type={MaterialType.Compass} />, guide: <PieceLink type={MaterialType.Guide} id={1} />, darwin: <PieceLink type={MaterialType.DarwinToken} />, icons: <TopicLink topic={HelpTopic.TileIcons} /> }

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
  return (
    <SpecimenSheet
      title={name}
      subtitle={`${facts.latin} · ${facts.size}`}
      story={t(`tile.${tile}.story`, facts.story)}
      actions={actions}
      badges={
        <>
          <TopicLink topic={HelpTopic.Ecosystems} bare>
            <Badge icon={<EcosystemIcon ecosystem={ecosystem!} />}>{ecosystemName(t, ecosystem!)}</Badge>
          </TopicLink>
          <TopicLink topic={HelpTopic.AnimalClasses} bare>
            <Badge icon={<ClassIcon animalClass={animalClass!} />}>{className(t, animalClass!)}</Badge>
          </TopicLink>
        </>
      }
    >
      {owner !== undefined && (
        <SheetSection title={owner === me ? t('help.in-my-notebook', 'In your notebook') : t('help.in-notebook', { defaultValue: 'In the notebook of {player}', player: ownerName })}>
          {covered ? (
            <SheetLine icon={<SheetIcon src={theoryBack} />}>
              {t('help.covered', 'Covered by another animal: its VP and its icons no longer count, but it still counts for the Theories of class, ecosystem and quarter.')}
            </SheetLine>
          ) : (
            <SheetLine>{t('help.visible', 'On top of its space: everything printed on it counts.')}</SheetLine>
          )}
        </SheetSection>
      )}
      {(owner === undefined || onBoard) && (
        <SheetSection title={t('help.when-studied', 'When you study it')}>
          {survey && (
            <SheetLine
              icon={<SheetIcon src={compass} />}
              now={notebook && (notebook.compassCount >= MAX_COMPASSES ? t('help.compass.full', 'You already have 5: you take none.') : t('help.compass.now', { defaultValue: 'You will have {count} of 5.', count: notebook.compassCount + 1 }))}
            >
              <Trans i18nKey="help.survey" defaults="Take a <compass>Compass</compass>." components={links} />
            </SheetLine>
          )}
          {!!guides && (
            <SheetLine
              icon={<SheetIcon src={guide} round />}
              now={notebook && (notebook.guides.length >= MAX_GUIDES ? t('help.guide.full', 'You already have 2: you hire none.') : t('help.guide.now', { defaultValue: 'You will have {count} of 2.', count: notebook.guides.length + 1 }))}
            >
              <Trans i18nKey="help.hire-guide" defaults="Hire a <guide>Guide</guide>: later, it lets you Sail or Probe." components={links} />
            </SheetLine>
          )}
          {emblematic && (
            <SheetLine icon={<SheetIcon src={darwin} />} now={me !== undefined && darwinOwner !== undefined && (darwinOwner === me ? t('help.darwin.mine', 'You already have it.') : <DarwinOwner owner={darwinOwner} />)}>
              <Trans i18nKey="help.emblematic" defaults="<icons>Emblematic animal</icons>: take the <darwin>Darwin token</darwin>." components={links} />
            </SheetLine>
          )}
          {onBoard && notebook && top !== undefined && (
            <SheetLine
              icon={<SheetIcon src={theoryBack} />}
              now={topDiscovery ? t('help.covers.vp', { defaultValue: '{animal} will lose its {vp} VP.', animal: t(`tile.${top}.name`, animalFacts[top]!.name), vp: topDiscovery }) : undefined}
            >
              {t('help.covers', {
                defaultValue: 'Your {ecosystem} · {class} space already holds the {animal}: it covers it and you develop a Theory.',
                ecosystem: ecosystemName(t, ecosystem!),
                class: className(t, animalClass!),
                animal: t(`tile.${top}.name`, animalFacts[top]!.name)
              })}
            </SheetLine>
          )}
          {onBoard && notebook && top === undefined && (
            <SheetLine icon={<SheetIcon src={publication} />} now={(completesRow || completesColumn) ? t('help.publication.now', { defaultValue: 'It completes a line of your notebook: you write a Publication ({vp} VP).', vp: PUBLICATION_VP }) : undefined}>
              {t('help.empty-space', { defaultValue: 'It goes on your empty {ecosystem} · {class} space.', ecosystem: ecosystemName(t, ecosystem!), class: className(t, animalClass!) })}
            </SheetLine>
          )}
        </SheetSection>
      )}
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        {!!discovery && (
          <SheetLine icon={<SheetIcon src={discoveryIcons[discovery]} />}>
            <Trans i18nKey="help.discovery" defaults="<icons>Discovery</icons>: {vp} VP while it is visible." values={{ vp: discovery }} components={links} />
          </SheetLine>
        )}
        {isChart && (
          <SheetLine icon={<SheetIcon src={chart} />} now={notebook && t('help.chart.now', { defaultValue: 'You have {count} Compasses.', count: notebook.compassCount })}>
            <Trans i18nKey="help.chart" defaults="<icons>Chart</icons>: 1 VP per <compass>Compass</compass> while it is visible." components={links} />
          </SheetLine>
        )}
        {emblematic && <SheetLine icon={<SheetIcon src={emblematicIcon} />}><Trans i18nKey="help.emblematic.end" defaults="Counts for <chapter/> (emblematic animals) while it is visible." components={{ chapter: <ChapterLink theory={Theory.Conclusion} /> }} /></SheetLine>}
        <SheetLine
          icon={<SheetIcon src={theoryBack} />}
          now={counting?.length ? t('help.theories.now', { defaultValue: 'It counts for your {chapters}.', chapters: counting.map((theory) => theoryChapter(t, theory)).join(', ') }) : undefined}
        >
          <Trans
            i18nKey="help.theories"
            defaults="Even covered, it counts for the Theories of its <cls>class</cls>, of its <eco>ecosystem</eco> and of its quarter of the notebook."
            components={{ cls: <TopicLink topic={HelpTopic.AnimalClasses} />, eco: <TopicLink topic={HelpTopic.Ecosystems} /> }}
          />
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
      <SheetSection title={t('help.when-inspired', 'When you take inspiration from him')}>
        {tooMany && <SheetLine>{t('help.characters.full', 'You were already inspired by 3 characters: you cannot take this one.')}</SheetLine>}
        {theory && (
          <SheetLine icon={<SheetIcon src={theoryBack} />} now={notebook && notebook.theories.length >= MAX_THEORIES ? t('help.theory.full', 'You will have 7: you will return one.') : undefined}>
            {t('help.take-theory', 'Take a Theory, on display or from the top of the draw pile.')}
          </SheetLine>
        )}
        {survey && (
          <SheetLine icon={<SheetIcon src={compass} />} now={notebook && notebook.compassCount >= MAX_COMPASSES ? t('help.compass.full', 'You already have 5: you take none.') : undefined}>
            <Trans i18nKey="help.survey" defaults="Take a <compass>Compass</compass>." components={links} />
          </SheetLine>
        )}
        {!!guides && (
          <SheetLine
            icon={<SheetIcon src={guide} round />}
            now={notebook && (notebook.guides.length >= MAX_GUIDES ? t('help.guide.full', 'You already have 2: you hire none.') : t('help.guide.now', { defaultValue: 'You will have {count} of 2.', count: Math.min(MAX_GUIDES, notebook.guides.length + guides) }))}
          >
            {guides > 1 ? <Trans i18nKey="help.hire-guides" defaults="Hire 2 <guide>Guides</guide>." components={links} /> : <Trans i18nKey="help.hire-guide" defaults="Hire a <guide>Guide</guide>: later, it lets you Sail or Probe." components={links} />}
          </SheetLine>
        )}
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        {isChart && <SheetLine icon={<SheetIcon src={chart} />}><Trans i18nKey="help.chart" defaults="<icons>Chart</icons>: 1 VP per <compass>Compass</compass> while it is visible." components={links} /></SheetLine>}
        {!!discovery && <SheetLine icon={<SheetIcon src={discoveryIcons[discovery]} />}>{t('help.character.vp', { defaultValue: '{vp} VP in the Discoveries category.', vp: discovery })}</SheetLine>}
        {!!guides && <SheetLine icon={<SheetIcon src={guideIcon} oval />}><Trans i18nKey="help.guide-icon" defaults="Each <icons>Guide</icons> icon counts for <chapter/>." components={{ ...links, chapter: <ChapterLink theory={Theory.MorphologyAndEmbryology} /> }} /></SheetLine>}
        <SheetLine>{t('help.character.limit', 'A naturalist may be inspired by 3 characters at most.')}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
