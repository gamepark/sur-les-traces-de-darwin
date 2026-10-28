import { MaterialHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { AdvancedPublication, AdvancedPublicationDescriptions } from '@gamepark/sur-les-traces-de-darwin/material/AdvancedPublication'
import {
  Classification,
  classificationClass,
  classificationEcosystem,
  CLASSIFICATION_VP,
  isCharacterClassification
} from '@gamepark/sur-les-traces-de-darwin/material/Classification'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Tile, TileDescriptions } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { Bonus } from '@gamepark/sur-les-traces-de-darwin/rules/Bonus'
import { ANIMAL_COST, CHARACTER_COST, EnglandHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/EnglandHelper'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { css } from '@emotion/react'
import { FC, ReactNode } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { isCorrespondences } from '../../expansion'
import emblematicIcon from '../../images/icons/emblematic.webp'
import guideIcon from '../../images/icons/guide-icon.jpg'
import classificationIcon from '../../images/icons/classification.webp'
import envelopeIcon from '../../images/icons/envelope.webp'
import compass from '../../images/tokens/compass.webp'
import publication from '../../images/tokens/publication-1.webp'
import { theoryBackImage } from '../backImages'
import classificationBack from '../../images/tokens/classification-back.jpg'
import { TopicLink } from './HelpLink'
import { HelpTopic } from './helpTopics'
import { className, ecosystemName } from './labels'
import { ClassIcon, EcosystemIcon } from './LabelIcons'
import { Badge, SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

const useNotebook = (player?: number) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId<PlayerColor>()
  const reader = (player as PlayerColor | undefined) ?? me
  return { rules, me, reader, notebook: reader !== undefined ? new NotebookHelper(rules.game, reader) : undefined }
}

/** The line of a bonus of the Correspondances expansion, in the helps of the tiles and of the advanced Publications */
export const BonusLine: FC<{ bonus: Bonus; count?: number }> = ({ bonus, count = 1 }) => {
  const { t } = useTranslation()
  const lines: Partial<Record<Bonus, { icon: ReactNode; text: string }>> = {
    [Bonus.Correspondence]: {
      icon: <SheetIcon src={envelopeIcon} />,
      text: t('help.bonus.correspondence', { defaultValue: '{count, plural, one {Correspondence: take an Envelope.} other {Correspondence: take # Envelopes.}}', count })
    },
    [Bonus.Classification]: {
      icon: <SheetIcon src={classificationIcon} />,
      text: t('help.bonus.classification', {
        defaultValue: '{count, plural, one {Classification: draw a token from the bag and place it on its space of your notebook.} other {Classification: draw # tokens from the bag and place them on their spaces of your notebook.}}',
        count
      })
    },
    [Bonus.MoveDarwin]: {
      icon: <SheetIcon src={emblematicIcon} />,
      text: t('help.bonus.move-darwin', 'Move: the Darwin token moves to the next space of the England board; take the bonus printed there.')
    },
    [Bonus.Publication]: { icon: <SheetIcon src={publication} />, text: t('help.bonus.publication', 'Write a Publication (5 VP).') },
    [Bonus.Theory]: { icon: <SheetIcon src={theoryBackImage()} />, text: t('help.take-theory', 'Take a Theory, on display or from the top of a draw pile.') },
    [Bonus.SwapTheory]: { icon: <SheetIcon src={theoryBackImage()} />, text: t('help.bonus.swap-theory', 'You may swap one of your Theories with one of the 3 on display.') },
    [Bonus.Guide]: { icon: <SheetIcon src={guideIcon} oval />, text: t('help.bonus.guide', 'Hire a Guide.') },
    [Bonus.Survey]: { icon: <SheetIcon src={compass} />, text: t('help.bonus.survey', 'Survey: take a Compass.') }
  }
  const line = lines[bonus]
  if (!line) return null
  return <SheetLine icon={line.icon}>{line.text}</SheetLine>
}

/** A list of bonuses, the repeated ones on a single line with their count */
export const BonusLines: FC<{ bonuses: Bonus[] }> = ({ bonuses }) => (
  <>
    {bonuses
      .filter((bonus, index) => bonuses.indexOf(bonus) === index)
      .map((bonus) => (
        <BonusLine key={bonus} bonus={bonus} count={bonuses.filter((other) => other === bonus).length} />
      ))}
  </>
)

/** The bonuses of a tile that the base game does not have: the crown moves the Darwin token when the expansion is played */
export const ExpansionTileLines: FC<{ tile: Tile }> = ({ tile }) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const { correspondence, classification, publication: writes, theorySwap, emblematic } = TileDescriptions[tile]
  return (
    <>
      {emblematic && isCorrespondences(rules) && <BonusLine bonus={Bonus.MoveDarwin} />}
      {!!correspondence && <BonusLine bonus={Bonus.Correspondence} count={correspondence} />}
      {!!classification && <BonusLine bonus={Bonus.Classification} count={classification} />}
      {writes && <BonusLine bonus={Bonus.Publication} />}
      {theorySwap && <BonusLine bonus={Bonus.SwapTheory} />}
    </>
  )
}

export const EnglandBoardHelp: FC<MaterialHelpProps> = () => {
  const { t } = useTranslation()
  const { rules, notebook, reader } = useNotebook()
  const envelopes = reader !== undefined ? new EnglandHelper(rules.game).envelopeCount(reader) : undefined
  return (
    <SpecimenSheet
      title={t('help.england.title', 'England')}
      story={t('help.england.story', 'England, 1856: Darwin is writing On the Origin of Species, and corresponds with the scientists of his time.')}
    >
      <SheetSection title={t('help.england.correspondence', 'Send a correspondence')}>
        <SheetLine now={envelopes !== undefined ? <EnvelopeCount count={envelopes} /> : undefined}>
          <Trans
            i18nKey="help.england.once"
            defaults="Once per turn, before or after the Beagle sails, pay <env/> to take a tile of this board: it goes into your notebook and gives its bonus."
            components={envelopeComponents}
          />
        </SheetLine>
        <SheetLine now={notebook && !notebook.canTakeCharacter ? t('help.characters.full.short', 'You already have 3 characters.') : undefined}>
          <Trans i18nKey="help.england.character" defaults="<b>A Character</b>: {cost} <env/>, on top of one of the 2 lower piles." values={{ cost: CHARACTER_COST }} components={envelopeComponents} />
        </SheetLine>
        <SheetLine>
          <Trans i18nKey="help.england.animal" defaults="<b>An Animal</b>: {cost} <env/>, on top of one of the 2 upper piles." values={{ cost: ANIMAL_COST }} components={envelopeComponents} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.england.darwin', 'The Darwin token')}>
        <BonusLine bonus={Bonus.MoveDarwin} />
        <SheetLine>{t('help.england.darwin.none', 'No one controls it: it is worth no VP at the end of the game.')}</SheetLine>
      </SheetSection>
      <SheetSection title={t('help.england.publications', 'Advanced Publications')}>
        <SheetLine icon={<SheetIcon src={publication} />}>
          {t('help.england.publications.text', 'The first to complete an animal class (a row) or an ecosystem (a column) of their notebook takes its advanced Publication instead of a Publication worth 5 VP, with its bonus.')}
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const EnvelopeHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const { rules, reader } = useNotebook(item.location?.player)
  const envelopes = reader !== undefined ? new EnglandHelper(rules.game).envelopeCount(reader) : undefined
  return (
    <SpecimenSheet title={t('help.envelope.title', 'Envelope')} story={t('help.envelope.story', 'Letters to the scientists of England: their support, and their documentation.')}>
      <SheetSection title={t('help.envelope.get', 'Get Envelopes')}>
        <BonusLine bonus={Bonus.Correspondence} />
      </SheetSection>
      <SheetSection title={t('help.england.correspondence', 'Send a correspondence')}>
        <SheetLine now={envelopes !== undefined ? <EnvelopeCount count={envelopes} /> : undefined}>
          <Trans
            i18nKey="help.envelope.spend"
            defaults="Once per turn: {character} <env/> for a Character of England, {animal} <env/> for an Animal."
            values={{ character: CHARACTER_COST, animal: ANIMAL_COST }}
            components={envelopeComponents}
          />
        </SheetLine>
        <SheetLine>{t('help.envelope.end', 'Envelopes left are worth no VP at the end of the game.')}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const ClassificationHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const { rules } = useNotebook()
  const classification = item.id as Classification | undefined
  const validated = !!item.location?.rotation
  const inBag = rules.material(MaterialType.Classification).location(LocationType.ClassificationBag).length
  return (
    <SpecimenSheet
      title={t('help.classification.title', 'Classification')}
      subtitle={t('help.classification.bag', { defaultValue: '{count, plural, =0 {The bag is empty} one {# token in the bag} other {# tokens in the bag}}', count: inBag })}
      badges={
        classification !== undefined &&
        (isCharacterClassification(classification) ? (
          <Badge>{t('help.classification.character', 'Characters')}</Badge>
        ) : (
          <>
            <Badge icon={<EcosystemIcon ecosystem={classificationEcosystem(classification)} />}>{ecosystemName(t, classificationEcosystem(classification))}</Badge>
            <Badge icon={<ClassIcon animalClass={classificationClass(classification)} />}>{className(t, classificationClass(classification))}</Badge>
          </>
        ))
      }
    >
      <SheetSection title={t('help.classification.draw', 'When you draw it')}>
        <BonusLine bonus={Bonus.Classification} />
        <SheetLine><ClassificationSpaceRule /></SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine now={item.location?.type === LocationType.ClassificationSpace ? (validated ? t('help.classification.validated', 'Validated.') : t('help.classification.waiting', 'Not validated yet.')) : undefined}>
          {t('help.classification.vp', { defaultValue: '{vp} VP for each Classification validated.', vp: CLASSIFICATION_VP })}
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const AdvancedPublicationHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const { rules } = useNotebook()
  const owner = item.location?.type === LocationType.PublicationSpace ? (item.location.player as PlayerColor) : undefined
  const ownerName = usePlayerName(owner)
  const me = usePlayerId<PlayerColor>()
  const publicationId = item.id as AdvancedPublication | undefined
  const descriptor = publicationId !== undefined ? AdvancedPublicationDescriptions[publicationId] : undefined
  const slot = item.location?.type === LocationType.AdvancedPublicationSlot ? item.location.x : undefined
  const score = owner !== undefined ? new ScoreHelper(rules.game, owner) : undefined
  return (
    <SpecimenSheet
      title={t('help.advanced-publication.title', 'Advanced Publication')}
      subtitle={descriptor && t('help.advanced-publication.vp', { defaultValue: '{vp} VP at the end of the game', vp: descriptor.vp })}
      badges={
        slot !== undefined &&
        (slot < 4 ? (
          <TopicLink topic={HelpTopic.AnimalClasses} bare>
            <Badge icon={<ClassIcon animalClass={slot + 1} />}>{className(t, slot + 1)}</Badge>
          </TopicLink>
        ) : (
          <TopicLink topic={HelpTopic.Ecosystems} bare>
            <Badge icon={<EcosystemIcon ecosystem={slot - 3} />}>{ecosystemName(t, slot - 3)}</Badge>
          </TopicLink>
        ))
      }
    >
      <SheetSection title={t('help.advanced-publication.write', 'Write it')}>
        <SheetLine icon={<SheetIcon src={publication} />}>
          {slot !== undefined
            ? slot < 4
              ? t('help.advanced-publication.class', 'The first to complete this animal class, a row of their notebook, takes it instead of a Publication worth 5 VP.')
              : t('help.advanced-publication.ecosystem', 'The first to complete this ecosystem, a column of their notebook, takes it instead of a Publication worth 5 VP.')
            : t('help.advanced-publication.first', 'The first to complete an animal class or an ecosystem in their notebook takes it, instead of a Publication worth 5 VP.')}
        </SheetLine>
        {descriptor && <BonusLines bonuses={descriptor.bonuses} />}
      </SheetSection>
      {owner !== undefined && score && (
        <SheetSection title={owner === me ? t('help.in-my-notebook', 'In your notebook') : t('help.in-notebook', { defaultValue: 'In the notebook of {player}', player: ownerName })}>
          <SheetLine>{t('help.advanced-publication.score', { defaultValue: 'Publications: {vp} VP in all.', vp: score.publicationsScore })}</SheetLine>
        </SheetSection>
      )}
    </SpecimenSheet>
  )
}

/** The cloth bag: the Classifications in it are not seen, its help is the only one */
export const BagHelp: FC = () => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const inBag = rules.material(MaterialType.Classification).location(LocationType.ClassificationBag).length
  return (
    <SpecimenSheet
      title={t('help.bag.title', 'The bag of Classifications')}
      subtitle={t('help.classification.bag', { defaultValue: '{count, plural, =0 {The bag is empty} one {# token in the bag} other {# tokens in the bag}}', count: inBag })}
    >
      <SheetSection title={t('help.classification.draw', 'When you draw it')}>
        <BonusLine bonus={Bonus.Classification} />
        <SheetLine><ClassificationSpaceRule /></SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine>{t('help.classification.vp', { defaultValue: '{vp} VP for each Classification validated.', vp: CLASSIFICATION_VP })}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

/** Where a Classification goes once drawn: its 2 VP side drawn in the sentence */
const ClassificationSpaceRule: FC = () => (
  <Trans
    i18nKey="help.classification.space"
    defaults="If a tile already lies on its space, turn it over at once on its <vp/> side. Otherwise, it waits there: the next tile placed on that space turns it over."
    components={{ vp: <img src={classificationBack} alt="2" css={inlineTokenCss} /> }}
  />
)

/* The framework shrinks the images of a help text: && passes it */
const inlineTokenCss = css`
  && {
    height: 1.4em;
    width: 1.4em;
    top: 0;
    margin: 0 0.1em;
    border-radius: 50%;
    vertical-align: -0.35em;
  }
`

/* The framework shrinks the images of a help text: && passes it */
const inlineEnvelopeCss = css`
  && {
    height: 1em;
    width: auto;
    top: 0;
    margin: 0 0.1em;
    vertical-align: -0.1em;
  }
`

/** An Envelope drawn in a sentence */
const envelopeComponents = { env: <img src={envelopeIcon} alt="" css={inlineEnvelopeCss} />, b: <strong /> }

const EnvelopeCount: FC<{ count: number }> = ({ count }) => (
  <Trans i18nKey="help.envelope.count" defaults="You have {count} <env/>." values={{ count }} components={envelopeComponents} />
)

