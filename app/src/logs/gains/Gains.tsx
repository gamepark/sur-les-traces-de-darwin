import { MaterialLogProps } from '@gamepark/react-game'
import { getEnumValues, isMoveItem, MoveItem } from '@gamepark/rules-api'
import { AdvancedPublicationDescriptions, isAdvancedPublication } from '@gamepark/sur-les-traces-de-darwin/material/AdvancedPublication'
import { Classification, CLASSIFICATION_VP } from '@gamepark/sur-les-traces-de-darwin/material/Classification'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PUBLICATION_VP } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { FC, ReactNode } from 'react'
import { Trans, useTranslation } from 'react-i18next'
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
  /** The picture of the piece, which opens its help; its name shows on hover */
  src?: string
  name: string
  round?: boolean
  type: MaterialType
  id?: number
  /** How many pieces of the same kind, or spaces for Darwin */
  count?: number
  vp?: number
  after?: ReactNode
}

/** One gain on its own line: how many, the picture of the piece (a click opens its help), then what it is worth */
const GainLine: FC<GainLineProps> = ({ src, name, round, type, id, count = 1, vp, after }) => (
  <div css={gainCss}>
    <span css={gainCountCss}>+{count}</span>
    <HelpLink type={type} id={id}>
      <span css={[gainIconCss, round && roundIconCss]}>{src && <img src={src} alt={name} title={name} />}</span>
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
  const { t } = useTranslation()
  const id = classificationId(move, context)
  const validated = !!move.location.rotation
  return (
    <GainLine
      src={id !== undefined ? classificationDescription.getImage(id) : undefined}
      name={validated ? t('log.gain.classification.validated', 'Validated Classification') : t('log.gain.classification', 'Classification')}
      round
      type={MaterialType.Classification}
      id={id}
      vp={validated ? CLASSIFICATION_VP : undefined}
    />
  )
}

const PublicationLine: FC<{ move: MoveItem; rules: GainContext['rules'] }> = ({ move, rules }) => {
  const { t } = useTranslation()
  const id = rules.material(MaterialType.Publication).getItem<number>(move.itemIndex).id
  const advanced = isAdvancedPublication(id)
  return (
    <GainLine
      src={publicationDescription.getImage(id)}
      name={advanced ? t('log.gain.publication.advanced', 'Advanced Publication') : t('log.gain.publication', 'Publication')}
      type={MaterialType.Publication}
      id={id}
      vp={advanced ? AdvancedPublicationDescriptions[id].vp : PUBLICATION_VP}
    />
  )
}

/** How each kind of gain is told */
const gainComponents: Record<GainKind, FC<GainProps>> = {
  [GainKind.Guide]: ({ moves, rules }) => {
    const { t } = useTranslation()
    const id = rules.material(MaterialType.Guide).getItem<number>(moves[0].itemIndex).id
    return <GainLine src={guideDescription.getImage(id)} name={t('log.gain.guide', 'Guide')} round type={MaterialType.Guide} id={id} count={moves.length} />
  },
  [GainKind.Compass]: ({ moves }) => {
    const { t } = useTranslation()
    return <GainLine src={compass} name={t('log.gain.compass', 'Compass')} type={MaterialType.Compass} count={moves.length} />
  },
  [GainKind.DarwinToken]: ({ rules }) => {
    const { t } = useTranslation()
    const holder = rules.material(MaterialType.DarwinToken).getItem()?.location.player as PlayerColor | undefined
    return (
      <GainLine
        src={darwin}
        name={t('log.gain.darwin', 'Darwin token')}
        type={MaterialType.DarwinToken}
        after={
          holder !== undefined && (
            <span>
              <Trans i18nKey="log.gain.darwin.from" defaults="taken from <holder/>" components={{ holder: <Who player={holder} /> }} />
            </span>
          )
        }
      />
    )
  },
  [GainKind.DarwinWalk]: ({ moves }) => {
    const { t } = useTranslation()
    return <GainLine src={darwin} name={t('log.gain.darwin.walk', 'Darwin walks in England')} type={MaterialType.DarwinToken} count={moves.length} />
  },
  [GainKind.Envelope]: ({ moves }) => {
    const { t } = useTranslation()
    const count = moves.reduce((sum, move) => sum + (move.quantity ?? 1), 0)
    return <GainLine src={envelope} name={t('log.gain.envelope', 'Envelope')} type={MaterialType.Envelope} count={count} />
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
      {moves.map((move) => (
        <PublicationLine key={move.itemIndex} move={move} rules={rules} />
      ))}
    </>
  ),
  [GainKind.AdvancedPublication]: ({ moves, rules }) => (
    <>
      {moves.map((move) => (
        <PublicationLine key={move.itemIndex} move={move} rules={rules} />
      ))}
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
