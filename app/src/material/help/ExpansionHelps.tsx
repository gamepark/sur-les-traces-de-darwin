import { css } from '@emotion/react'
import { MaterialHelpProps, usePlayerId, useRules } from '@gamepark/react-game'
import { Classification, classificationClass, classificationEcosystem, CLASSIFICATION_VP, isCharacterClassification } from '@gamepark/sur-les-traces-de-darwin/material/Classification'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Tile, TileDescriptions } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { Bonus } from '@gamepark/sur-les-traces-de-darwin/rules/Bonus'
import { ANIMAL_COST, CHARACTER_COST, DARWIN_SPACES, DarwinSpaceBonuses, EnglandHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/EnglandHelper'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { Memory } from '@gamepark/sur-les-traces-de-darwin/rules/Memory'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, ReactNode } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { isCorrespondences } from '../../expansion'
import characterIcon from '../../images/icons/character.jpg'
import emblematicIcon from '../../images/icons/emblematic.webp'
import classificationBack from '../../images/tokens/classification-back.jpg'
import { tileBackImage } from '../backImages'
import { ClassPill, EcosystemPill } from './LabelPills'
import { pieceIcons } from './PieceIcons'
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

const roundCss = css`
  && {
    width: 1.25em;
    border-radius: 50%;
  }
`

/** The pieces drawn in the sentences, clickable (see PieceIcons), with <vp/> the 2 VP side of a Classification and <crown/> */
const pieces = () => ({
  ...pieceIcons(),
  vp: <img src={classificationBack} alt="2" css={[inlineCss, roundCss]} />,
  crown: <img src={emblematicIcon} alt="" css={inlineCss} />
})

const useReader = (player?: number) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId<PlayerColor>()
  const reader = (player as PlayerColor | undefined) ?? me
  return { rules, me, reader, notebook: reader !== undefined ? new NotebookHelper(rules.game, reader) : undefined }
}

/** The line of a bonus, in the helps of the tiles, of the advanced Publications and of the Darwin token */
export const BonusLine: FC<{ bonus: Bonus; count?: number }> = ({ bonus, count = 1 }) => {
  const icons = pieces()
  const lines: Record<Bonus, { icon?: ReactNode; text: ReactNode }> = {
    [Bonus.Correspondence]: {
      text: <Trans i18nKey="help.bonus.correspondence" values={{ count }} components={icons} />
    },
    [Bonus.Classification]: {
      text: <Trans i18nKey="help.bonus.classification" values={{ count }} components={icons} />
    },
    [Bonus.MoveDarwin]: {
      icon: <SheetIcon src={emblematicIcon} />,
      text: (
        <Trans
          i18nKey="help.bonus.move-darwin"
          components={icons}
        />
      )
    },
    [Bonus.Publication]: { text: <Trans i18nKey="help.bonus.publication" components={icons} /> },
    [Bonus.Theory]: { text: <Trans i18nKey="help.take-theory" components={icons} /> },
    [Bonus.SwapTheory]: { text: <Trans i18nKey="help.bonus.swap-theory" components={icons} /> },
    [Bonus.Guide]: { text: <Trans i18nKey="help.bonus.guide" components={icons} /> },
    [Bonus.Survey]: { text: <Trans i18nKey="help.bonus.survey" components={icons} /> },
    [Bonus.DarwinToken]: { text: <Trans i18nKey="help.bonus.darwin" components={icons} /> }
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
  if (sent) return <>{t('help.envelope.sent')}</>
  return <Trans i18nKey="help.envelope.count" values={{ count }} components={pieces()} />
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
          components={pieces()}
        />
      </SheetLine>
      <SheetLine
        icon={<SheetIcon src={characterIcon} round />}
        now={notebook && !notebook.canTakeCharacter ? t('help.correspondence.characters-full') : undefined}
      >
        <Trans
          i18nKey="help.correspondence.character"
          values={{ cost: CHARACTER_COST }}
          components={pieces()}
        />
      </SheetLine>
      <SheetLine icon={<SheetIcon src={tileBackImage()} />}>
        <Trans
          i18nKey="help.correspondence.animal"
          values={{ cost: ANIMAL_COST }}
          components={pieces()}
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
          components={pieces()}
        />
      </SheetLine>
      <SheetLine now={<NextSpace bonuses={DarwinSpaceBonuses[(space + 1) % DARWIN_SPACES]} />}>
        {t('help.darwin-walk.nobody')}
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
      values={{ envelopes, classifications, both: String(envelopes > 0 && classifications > 0) }}
      components={pieces()}
    />
  )
}

export const EnglandBoardHelp: FC<MaterialHelpProps> = () => {
  const { t } = useTranslation()
  const { reader } = useReader()
  return (
    <SpecimenSheet
      title={t('help.england.title')}
      subtitle={t('help.england.subtitle')}
      story={t('help.england.story')}
    >
      <SheetSection title={t('help.england.correspondence')}>
        <CorrespondenceRule player={reader} />
      </SheetSection>
      <SheetSection title={t('help.england.darwin')}>
        <DarwinWalk />
      </SheetSection>
      <SheetSection title={t('help.england.publications')}>
        <SheetLine>
          <Trans
            i18nKey="help.england.publications.text"
            components={pieces()}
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
    <SpecimenSheet title={t('help.darwin.title')} subtitle={t('help.england.subtitle')}>
      <SheetSection title={t('help.england.darwin')}>
        <DarwinWalk />
      </SheetSection>
    </SpecimenSheet>
  )
}

export const EnvelopeHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const { reader } = useReader(item.location?.player)
  return (
    <SpecimenSheet title={t('help.envelope.title')} story={t('help.envelope.story')}>
      <SheetSection title={t('help.envelope.use')}>
        <CorrespondenceRule player={reader} />
      </SheetSection>
      <SheetSection title={t('help.envelope.get')}>
        <SheetLine>
          <Trans i18nKey="help.envelope.how" components={pieces()} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end')}>
        <SheetLine>
          <Trans i18nKey="help.envelope.end" components={pieces()} />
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
        components={pieces()}
      />
    </SheetLine>
    <SheetLine>
      <Trans
        i18nKey="help.classification.how"
        components={pieces()}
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
      title={t('help.bag.title')}
      subtitle={t('help.classification.bag', { count: inBag })}
    >
      <SheetSection title={t('help.classification.rule')}>
        <ClassificationRule />
      </SheetSection>
      {validated !== undefined && (
        <SheetSection title={t('help.in-my-notebook')}>
          <SheetLine>
            {t('help.classification.score', {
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
      title={t('help.classification.title')}
      badges={
        classification !== undefined &&
        (isCharacterClassification(classification) ? (
          <Badge icon={<SheetIcon src={characterIcon} round />}>{t('help.classification.character')}</Badge>
        ) : (
          <>
            <EcosystemPill ecosystem={classificationEcosystem(classification)} />
            <ClassPill animalClass={classificationClass(classification)} />
          </>
        ))
      }
    >
      {onNotebook && (
        <SheetSection title={t('help.classification.now')}>
          <SheetLine>
            {validated ? (
              <Trans i18nKey="help.classification.validated" components={pieces()} />
            ) : (
              t('help.classification.waiting')
            )}
          </SheetLine>
        </SheetSection>
      )}
      <SheetSection title={t('help.classification.rule')}>
        <ClassificationRule />
      </SheetSection>
    </SpecimenSheet>
  )
}

