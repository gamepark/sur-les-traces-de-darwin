import { MaterialLogProps } from '@gamepark/react-game'
import { getEnumValues, isMoveItem, MoveItem } from '@gamepark/rules-api'
import { AdvancedPublicationDescriptions, isAdvancedPublication } from '@gamepark/sur-les-traces-de-darwin/material/AdvancedPublication'
import { Classification, CLASSIFICATION_VP } from '@gamepark/sur-les-traces-de-darwin/material/Classification'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PUBLICATION_VP } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { FC, ReactNode } from 'react'
import { Trans } from 'react-i18next'
import compass from '../../images/tokens/compass.webp'
import darwin from '../../images/tokens/darwin.webp'
import envelope from '../../images/tokens/envelope.jpg'
import { classificationDescription } from '../../material/ExpansionDescriptions'
import { guideDescription, publicationDescription } from '../../material/TokenDescriptions'
import { HelpLink, Who } from '../LogLinks'
import { gainCountCss, gainCss, gainIconCss, gainVpCss, roundIconCss } from '../logs.css'
import { GainKind } from './GainKind'
import { drawOf, GainContext, gainContext, gainMatches } from './gainMatches'

type GainProps = GainContext & { moves: MoveItem[] }

type GainLineProps = {
  /** The picture of the piece */
  src?: string
  round?: boolean
  /** The piece whose help its name opens */
  type: MaterialType
  id?: number
  /** Several pieces of the same kind gained at once */
  count?: number
  vp?: number
  children?: ReactNode
  after?: ReactNode
}

/** One gain on its own line: how many, the piece, its name opening its help, then what it is worth */
const GainLine: FC<GainLineProps> = ({ src, round, type, id, count = 1, vp, children, after }) => (
  <div css={gainCss}>
    <span css={gainCountCss}>+{count}</span>
    <span css={[gainIconCss, round && roundIconCss]}>{src && <img src={src} alt="" />}</span>
    <HelpLink type={type} id={id}>
      {children}
    </HelpLink>
    {after}
    {vp !== undefined && (
      <span css={gainVpCss}>
        <Trans i18nKey="log.vp" defaults="+{vp} VP" values={{ vp }} />
      </span>
    )}
  </div>
)

const classificationId = (move: MoveItem, { rules, consequences }: GainContext) =>
  (drawOf(move, consequences)?.reveal?.id ?? rules.material(MaterialType.Classification).getItem(move.itemIndex).id) as Classification | undefined

/** A Classification, validated or not: 2 VP once a tile covers its space */
const ClassificationLine: FC<{ move: MoveItem; context: GainContext }> = ({ move, context }) => {
  const id = classificationId(move, context)
  const validated = !!move.location.rotation
  return (
    <GainLine
      src={id !== undefined ? classificationDescription.getImage(id) : undefined}
      round
      type={MaterialType.Classification}
      id={id}
      vp={validated ? CLASSIFICATION_VP : undefined}
    >
      {validated ? <Trans i18nKey="log.gain.classification.validated" defaults="Validated Classification" /> : <Trans i18nKey="log.gain.classification" defaults="Classification" />}
    </GainLine>
  )
}

/** How each kind of gain is told */
const gainComponents: Record<GainKind, FC<GainProps>> = {
  [GainKind.Guide]: ({ moves, rules }) => {
    const id = rules.material(MaterialType.Guide).getItem<number>(moves[0].itemIndex).id
    return (
      <GainLine src={guideDescription.getImage(id)} round type={MaterialType.Guide} id={id} count={moves.length}>
        <Trans i18nKey="log.gain.guide" defaults="{count, plural, one {Guide} other {Guides}}" values={{ count: moves.length }} />
      </GainLine>
    )
  },
  [GainKind.Compass]: ({ moves }) => (
    <GainLine src={compass} type={MaterialType.Compass} count={moves.length}>
      <Trans i18nKey="log.gain.compass" defaults="{count, plural, one {Compass} other {Compasses}}" values={{ count: moves.length }} />
    </GainLine>
  ),
  [GainKind.DarwinToken]: ({ rules }) => {
    const holder = rules.material(MaterialType.DarwinToken).getItem()?.location.player as PlayerColor | undefined
    return (
      <GainLine
        src={darwin}
        type={MaterialType.DarwinToken}
        after={
          holder !== undefined && (
            <span>
              <Trans i18nKey="log.gain.darwin.from" defaults="taken from <holder/>" components={{ holder: <Who player={holder} /> }} />
            </span>
          )
        }
      >
        <Trans i18nKey="log.gain.darwin" defaults="Darwin token" />
      </GainLine>
    )
  },
  [GainKind.DarwinWalk]: ({ moves }) => (
    <GainLine src={darwin} type={MaterialType.DarwinToken} count={moves.length}>
      <Trans i18nKey="log.gain.darwin.walk" defaults="{count, plural, one {Space for Darwin} other {Spaces for Darwin}}" values={{ count: moves.length }} />
    </GainLine>
  ),
  [GainKind.Envelope]: ({ moves }) => {
    const count = moves.reduce((sum, move) => sum + (move.quantity ?? 1), 0)
    return (
      <GainLine src={envelope} type={MaterialType.Envelope} count={count}>
        <Trans i18nKey="log.gain.envelope" defaults="{count, plural, one {Envelope} other {Envelopes}}" values={{ count }} />
      </GainLine>
    )
  },
  [GainKind.Classification]: ({ moves, ...context }) => (
    <>
      {moves.map((move) => (
        <ClassificationLine key={move.itemIndex} move={move} context={context} />
      ))}
    </>
  ),
  [GainKind.ClassificationValidated]: ({ moves, ...context }) => (
    <>
      {moves.map((move) => (
        <ClassificationLine key={move.itemIndex} move={move} context={context} />
      ))}
    </>
  ),
  [GainKind.Publication]: ({ moves, rules }) => (
    <>
      {moves.map((move) => {
        const id = rules.material(MaterialType.Publication).getItem<number>(move.itemIndex).id
        return (
          <GainLine key={move.itemIndex} src={publicationDescription.getImage(id)} type={MaterialType.Publication} id={id} vp={PUBLICATION_VP}>
            <Trans i18nKey="log.gain.publication" defaults="Publication" />
          </GainLine>
        )
      })}
    </>
  ),
  [GainKind.AdvancedPublication]: ({ moves, rules }) => (
    <>
      {moves.map((move) => {
        const id = rules.material(MaterialType.Publication).getItem<number>(move.itemIndex).id
        return (
          <GainLine
            key={move.itemIndex}
            src={publicationDescription.getImage(id)}
            type={MaterialType.Publication}
            id={id}
            vp={isAdvancedPublication(id) ? AdvancedPublicationDescriptions[id].vp : undefined}
          >
            <Trans i18nKey="log.gain.publication.advanced" defaults="Advanced Publication" />
          </GainLine>
        )
      })}
    </>
  )
}

/** All that the action brings, one gain a line under the action, told on its first gain */
export const GainsLog: FC<MaterialLogProps<MoveItem>> = ({ context }) => {
  const gain = gainContext(context)
  const moves = gain.consequences.filter(isMoveItem)
  return (
    <>
      {getEnumValues(GainKind).map((kind) => {
        const matching = moves.filter((move) => gainMatches[kind](move, gain))
        const Component = gainComponents[kind]
        return matching.length > 0 && <Component key={kind} moves={matching} {...gain} />
      })}
    </>
  )
}
