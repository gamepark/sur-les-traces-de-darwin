import { css } from '@emotion/react'
import { MaterialHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { AdvancedPublication, AdvancedPublicationDescriptions } from '@gamepark/sur-les-traces-de-darwin/material/AdvancedPublication'
import { Classification, classificationClass, classificationEcosystem, CLASSIFICATION_VP, isCharacterClassification } from '@gamepark/sur-les-traces-de-darwin/material/Classification'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Tile, TileDescriptions } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { Bonus } from '@gamepark/sur-les-traces-de-darwin/rules/Bonus'
import { ANIMAL_COST, CHARACTER_COST, DARWIN_SPACES, DarwinSpaceBonuses, EnglandHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/EnglandHelper'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { Memory } from '@gamepark/sur-les-traces-de-darwin/rules/Memory'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, ReactNode } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { isCorrespondences } from '../../expansion'
import characterIcon from '../../images/icons/character.jpg'
import classificationIcon from '../../images/icons/classification.webp'
import emblematicIcon from '../../images/icons/emblematic.webp'
import envelopeIcon from '../../images/icons/envelope.webp'
import guideIcon from '../../images/icons/guide-icon.jpg'
import classificationBack from '../../images/tokens/classification-back.jpg'
import compass from '../../images/tokens/compass.webp'
import darwin from '../../images/tokens/darwin.webp'
import publication from '../../images/tokens/publication-1.webp'
import { theoryBackImage, tileBackImage } from '../backImages'
import { PieceLink } from './HelpLink'
import { ClassPill, EcosystemPill } from './LabelPills'
import { Badge, SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/*
 * The helps of the Correspondances expansion, written for a player who does not know it: each one tells what the piece
 * is for, how to get it, what it is worth, and where the reader stands now. The pieces are drawn in the sentences rather
 * than named.
 */

/* The framework shrinks the images of a help text: && passes it */
const inlineCss = css`
  && {
    height: 1.25em;
    width: auto;
    top: 0;
    margin: 0 0.1em;
    vertical-align: -0.25em;
  }
`

/* The Publication worth 5 VP: an open book, wider */
const bookCss = css`
  && {
    height: 1.5em;
    vertical-align: -0.4em;
  }
`

const roundCss = css`
  && {
    width: 1.25em;
    border-radius: 50%;
  }
`

/** The pieces drawn in the sentences: <env/> Envelope, <cls/> Classification, <vp/> its 2 VP side, <crown/>, <b>bold</b> */
const pieces = {
  env: <img src={envelopeIcon} alt="" css={inlineCss} />,
  cls: <img src={classificationIcon} alt="" css={inlineCss} />,
  vp: <img src={classificationBack} alt="2" css={[inlineCss, roundCss]} />,
  crown: <img src={emblematicIcon} alt="" css={inlineCss} />,
  pub: <img src={publication} alt="5" css={[inlineCss, bookCss]} />,
  b: <strong />
}

/** The same, with the words that open another help: <bag>, <england> */
const pieceLinks = {
  ...pieces,
  bag: <PieceLink type={MaterialType.Classification} />,
  england: <PieceLink type={MaterialType.EnglandBoard} />
}

const useReader = (player?: number) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId<PlayerColor>()
  const reader = (player as PlayerColor | undefined) ?? me
  return { rules, me, reader, notebook: reader !== undefined ? new NotebookHelper(rules.game, reader) : undefined }
}

/** The line of a bonus, in the helps of the tiles, of the advanced Publications and of the Darwin token */
export const BonusLine: FC<{ bonus: Bonus; count?: number }> = ({ bonus, count = 1 }) => {
  const { t } = useTranslation()
  const lines: Record<Bonus, { icon: ReactNode; text: ReactNode }> = {
    [Bonus.Correspondence]: {
      icon: <SheetIcon src={envelopeIcon} />,
      text: <Trans i18nKey="help.bonus.correspondence" defaults="{count, plural, one {Take an Envelope.} other {Take # Envelopes.}}" values={{ count }} />
    },
    [Bonus.Classification]: {
      icon: <SheetIcon src={classificationIcon} />,
      text: (
        <Trans
          i18nKey="help.bonus.classification"
          defaults="{count, plural, one {Draw a <bag>Classification</bag> token from the bag.} other {Draw # <bag>Classification</bag> tokens from the bag.}}"
          values={{ count }}
          components={pieceLinks}
        />
      )
    },
    [Bonus.MoveDarwin]: {
      icon: <SheetIcon src={emblematicIcon} />,
      text: t('help.bonus.move-darwin', 'The Darwin token moves one space on the England board: you get what is drawn on its new space.')
    },
    [Bonus.Publication]: { icon: <SheetIcon src={publication} />, text: t('help.bonus.publication', 'Write a Publication (5 VP).') },
    [Bonus.Theory]: { icon: <SheetIcon src={theoryBackImage()} />, text: t('help.take-theory', 'Take a Theory, on display or from the top of a draw pile.') },
    [Bonus.SwapTheory]: { icon: <SheetIcon src={theoryBackImage()} />, text: t('help.bonus.swap-theory', 'You may swap one of your Theories with one of the 3 on display.') },
    [Bonus.Guide]: { icon: <SheetIcon src={guideIcon} oval />, text: t('help.bonus.guide', 'Hire a Guide.') },
    [Bonus.Survey]: { icon: <SheetIcon src={compass} />, text: t('help.bonus.survey', 'Take a Compass.') },
    [Bonus.DarwinToken]: { icon: <SheetIcon src={darwin} />, text: t('help.bonus.darwin', 'Take the Darwin token.') }
  }
  const line = lines[bonus]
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

/** How many Envelopes the reader has, and whether they already sent a correspondence this turn */
const EnvelopeNow: FC<{ player?: PlayerColor }> = ({ player }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  if (player === undefined) return null
  const count = new EnglandHelper(rules.game).envelopeCount(player)
  const sent = rules.isTurnToPlay(player) && !!rules.remind(Memory.CorrespondenceSent)
  if (sent) return <>{t('help.envelope.sent', 'You already sent one this turn.')}</>
  return <Trans i18nKey="help.envelope.count" defaults="You have {count} <env/>." values={{ count }} components={pieces} />
}

/** Send a correspondence (rules p. 6), told the same way in the help of the board and of the Envelope */
const CorrespondenceRule: FC<{ player?: PlayerColor }> = ({ player }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const notebook = player !== undefined ? new NotebookHelper(rules.game, player) : undefined
  return (
    <>
      <SheetLine now={<EnvelopeNow player={player} />}>
        <Trans
          i18nKey="help.correspondence.what"
          defaults="Once per turn, at its start or at its end, you may spend <env/> to bring a tile of the <england>England board</england> into your notebook, on top of the tile you study."
          components={pieceLinks}
        />
      </SheetLine>
      <SheetLine
        icon={<SheetIcon src={characterIcon} round />}
        now={notebook && !notebook.canTakeCharacter ? t('help.correspondence.characters-full', 'You already have 3 characters: you cannot take another one.') : undefined}
      >
        <Trans
          i18nKey="help.correspondence.character"
          defaults="<b>A Character</b>, on top of a lower pile: {cost} <env/>. You get its bonus at once."
          values={{ cost: CHARACTER_COST }}
          components={pieces}
        />
      </SheetLine>
      <SheetLine icon={<SheetIcon src={tileBackImage()} />}>
        <Trans
          i18nKey="help.correspondence.animal"
          defaults="<b>An Animal</b>, on top of an upper pile: {cost} <env/>. It goes on its space of your notebook and you get its bonus, as when you study it."
          values={{ cost: ANIMAL_COST }}
          components={pieces}
        />
      </SheetLine>
    </>
  )
}

/** How the Darwin token walks on the England board with the expansion, and what its next space gives */
const DarwinWalk: FC = () => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const space = new EnglandHelper(rules.game).darwin.getItem()?.location.x ?? 0
  return (
    <>
      <SheetLine icon={<SheetIcon src={emblematicIcon} />}>
        <Trans
          i18nKey="help.darwin-walk.how"
          defaults="Each time a tile gives you a <crown/>, the Darwin token moves one space, following the arrows: you get what is drawn on its new space."
          components={pieces}
        />
      </SheetLine>
      <SheetLine now={<NextSpace bonuses={DarwinSpaceBonuses[(space + 1) % DARWIN_SPACES]} />}>
        {t('help.darwin-walk.nobody', 'It belongs to nobody and is worth no VP.')}
      </SheetLine>
    </>
  )
}

const NextSpace: FC<{ bonuses: Bonus[] }> = ({ bonuses }) => {
  const envelopes = bonuses.filter((bonus) => bonus === Bonus.Correspondence).length
  const classifications = bonuses.filter((bonus) => bonus === Bonus.Classification).length
  return (
    <Trans
      i18nKey="help.darwin-walk.next"
      defaults="Next space: {envelopes, plural, =0 {} other {# <env/>}}{both, select, true { and } other {}}{classifications, plural, =0 {} other {# <cls/>}}."
      values={{ envelopes, classifications, both: String(envelopes > 0 && classifications > 0) }}
      components={pieces}
    />
  )
}

export const EnglandBoardHelp: FC<MaterialHelpProps> = () => {
  const { t } = useTranslation()
  const { reader } = useReader()
  return (
    <SpecimenSheet
      title={t('help.england.title', 'England')}
      subtitle={t('help.england.subtitle', 'Correspondances expansion')}
      story={t('help.england.story', 'England, 1856: Darwin is writing On the Origin of Species, and corresponds with the scientists of his time.')}
    >
      <SheetSection title={t('help.england.correspondence', 'Send a correspondence')}>
        <CorrespondenceRule player={reader} />
      </SheetSection>
      <SheetSection title={t('help.england.darwin', 'The Darwin token')}>
        <DarwinWalk />
      </SheetSection>
      <SheetSection title={t('help.england.publications', 'Advanced Publications')}>
        <SheetLine>
          <Trans
            i18nKey="help.england.publications.text"
            defaults="Be the first to fill a whole row (an animal class) or column (an ecosystem) of your notebook: you take the book of that row or column instead of a <pub/>. It is worth the VP of its laurel wreath, and sometimes gives a bonus at once."
            components={pieces}
          />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

/** The Darwin token when the expansion is played: it walks on the England board, nobody holds it */
export const DarwinWalkHelp: FC = () => {
  const { t } = useTranslation()
  return (
    <SpecimenSheet title={t('help.darwin.title', 'Darwin token')} subtitle={t('help.england.subtitle', 'Correspondances expansion')}>
      <SheetSection title={t('help.england.darwin', 'The Darwin token')}>
        <DarwinWalk />
      </SheetSection>
    </SpecimenSheet>
  )
}

export const EnvelopeHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const { reader } = useReader(item.location?.player)
  return (
    <SpecimenSheet title={t('help.envelope.title', 'Envelope')} story={t('help.envelope.story', 'Letters to the scientists of England: their support, and their documentation.')}>
      <SheetSection title={t('help.envelope.use', 'What for')}>
        <CorrespondenceRule player={reader} />
      </SheetSection>
      <SheetSection title={t('help.envelope.get', 'How to get some')}>
        <SheetLine>
          <Trans i18nKey="help.envelope.how" defaults="Some tiles, advanced Publications and spaces of the Darwin token show <env/>: each one gives you an Envelope." components={pieces} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine>
          <Trans i18nKey="help.envelope.end" defaults="The <env/> you have left are worth nothing: spend them!" components={pieces} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

/** What a Classification is for and how it is drawn, the same in the help of the bag and of a token */
const ClassificationRule: FC = () => (
  <>
    <SheetLine>
      <Trans
        i18nKey="help.classification.what"
        defaults="Each token names a space of your notebook: an ecosystem (its colour) and an animal class (its silhouette), or your characters. Cover that space with a tile to turn the token over: it is then worth <vp/> at the end of the game."
        components={pieces}
      />
    </SheetLine>
    <SheetLine>
      <Trans
        i18nKey="help.classification.how"
        defaults="When a tile or the Darwin token shows <cls/>, draw a token at random. It goes on its space; if a tile already lies there, it turns over at once."
        components={pieces}
      />
    </SheetLine>
  </>
)

/** The cloth bag: the Classifications in it are not seen, its help is the only one */
export const BagHelp: FC = () => {
  const { t } = useTranslation()
  const { rules, notebook } = useReader()
  const inBag = rules.material(MaterialType.Classification).location(LocationType.ClassificationBag).length
  const validated = notebook?.classifications.filter((item) => !!item.location.rotation).length
  return (
    <SpecimenSheet
      title={t('help.bag.title', 'The bag of Classifications')}
      subtitle={t('help.classification.bag', { defaultValue: '{count, plural, =0 {The bag is empty} one {# token in the bag} other {# tokens in the bag}}', count: inBag })}
    >
      <SheetSection title={t('help.classification.rule', 'How it works')}>
        <ClassificationRule />
      </SheetSection>
      {validated !== undefined && (
        <SheetSection title={t('help.in-my-notebook', 'In your notebook')}>
          <SheetLine>
            {t('help.classification.score', {
              defaultValue: '{count, plural, =0 {No Classification turned over yet.} one {1 Classification turned over: {vp} VP.} other {# Classifications turned over: {vp} VP.}}',
              count: validated,
              vp: validated * CLASSIFICATION_VP
            })}
          </SheetLine>
        </SheetSection>
      )}
    </SpecimenSheet>
  )
}

export const ClassificationHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const classification = item.id as Classification | undefined
  const onNotebook = item.location?.type === LocationType.ClassificationSpace
  const validated = !!item.location?.rotation
  return (
    <SpecimenSheet
      title={t('help.classification.title', 'Classification')}
      badges={
        classification !== undefined &&
        (isCharacterClassification(classification) ? (
          <Badge icon={<SheetIcon src={characterIcon} round />}>{t('help.classification.character', 'Characters')}</Badge>
        ) : (
          <>
            <EcosystemPill ecosystem={classificationEcosystem(classification)} />
            <ClassPill animalClass={classificationClass(classification)} />
          </>
        ))
      }
    >
      {onNotebook && (
        <SheetSection title={t('help.classification.now', 'Now')}>
          <SheetLine>
            {validated ? (
              <Trans i18nKey="help.classification.validated" defaults="Turned over: it is worth <vp/> at the end of the game." components={pieces} />
            ) : (
              t('help.classification.waiting', 'It waits for a tile on its space: place one there to turn it over.')
            )}
          </SheetLine>
        </SheetSection>
      )}
      <SheetSection title={t('help.classification.rule', 'How it works')}>
        <ClassificationRule />
      </SheetSection>
    </SpecimenSheet>
  )
}

export const AdvancedPublicationHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const owner = item.location?.type === LocationType.PublicationSpace ? (item.location.player as PlayerColor) : undefined
  const ownerName = usePlayerName(owner)
  const { rules, me } = useReader()
  const publicationId = item.id as AdvancedPublication | undefined
  const descriptor = publicationId !== undefined ? AdvancedPublicationDescriptions[publicationId] : undefined
  const slot = item.location?.type === LocationType.AdvancedPublicationSlot ? item.location.x : undefined
  const isClass = slot !== undefined && slot < 4
  return (
    <SpecimenSheet
      title={t('help.advanced-publication.title', 'Advanced Publication')}
      subtitle={descriptor && t('help.advanced-publication.vp', { defaultValue: '{vp} VP at the end of the game', vp: descriptor.vp })}
      badges={
        slot !== undefined &&
        (isClass ? <ClassPill animalClass={slot + 1} /> : <EcosystemPill ecosystem={slot - 3} />)
      }
    >
      {owner !== undefined ? (
        <SheetSection title={owner === me ? t('help.in-my-notebook', 'In your notebook') : t('help.in-notebook', { defaultValue: 'In the notebook of {player}', player: ownerName })}>
          <SheetLine>{t('help.advanced-publication.score', { defaultValue: 'Publications: {vp} VP in all.', vp: new ScoreHelper(rules.game, owner).publicationsScore })}</SheetLine>
        </SheetSection>
      ) : (
        <SheetSection title={t('help.advanced-publication.get', 'How to get it')}>
          <SheetLine>
            {slot === undefined ? (
              <Trans i18nKey="help.advanced-publication.first" defaults="Be the first to fill a whole row or column of your notebook: you take its book instead of a <pub/>." components={pieces} />
            ) : isClass ? (
              <Trans
                i18nKey="help.advanced-publication.class"
                defaults="Be the first to fill the 4 spaces <line/> of your notebook: you take this book instead of a <pub/>."
                components={{ ...pieces, line: <ClassPill animalClass={slot + 1} inline /> }}
              />
            ) : (
              <Trans
                i18nKey="help.advanced-publication.ecosystem"
                defaults="Be the first to fill the 4 spaces <line/> of your notebook: you take this book instead of a <pub/>."
                components={{ ...pieces, line: <EcosystemPill ecosystem={slot - 3} inline /> }}
              />
            )}
          </SheetLine>
        </SheetSection>
      )}
      {descriptor && descriptor.bonuses.length > 0 && (
        <SheetSection title={t('help.advanced-publication.bonus', 'When you take it')}>
          <BonusLines bonuses={descriptor.bonuses} />
        </SheetSection>
      )}
    </SpecimenSheet>
  )
}
