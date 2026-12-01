import { css } from '@emotion/react'
import { faEye as faEyeOpen } from '@fortawesome/free-regular-svg-icons/faEye'
import { faEye } from '@fortawesome/free-solid-svg-icons/faEye'
import { faHourglassHalf } from '@fortawesome/free-solid-svg-icons/faHourglassHalf'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Avatar, PlayMoveButton, PlayerTimer, transparencyShadowEffect, useMaterialContext, usePlayerName, useRules } from '@gamepark/react-game'
import { MaterialMoveBuilder } from '@gamepark/rules-api'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { EnglandHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/EnglandHelper'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { isCorrespondences } from '../expansion'
import { theoryBackImage } from '../material/backImages'
import envelope from '../images/tokens/envelope.jpg'
import victoryPoints from '../images/icons/vp-laurel-red.webp'
import compass from '../images/tokens/compass.webp'
import guide from '../images/tokens/guide-1.jpg'
import publication from '../images/tokens/publication-1.webp'
import { BAND_HEIGHT, BOARD_HEIGHT, BOARD_WIDTH, getMainPlayer, getMe, getNotebookPlacement } from '../locators/TableLayout'
import { leather } from './leather'
import { TableAnchor } from '../table/TableAnchor'
import { TurnOrderSeal } from './TurnOrderSeal'
import { useBandPlayedDown } from './useBandPlayedDown'


/**
 * A band glued on the top edge of every notebook, in place of the player panels. It is anchored on the centre of the
 * notebook and turned with it. The band of a notebook in the row is the button that shows that notebook large (a
 * transient changeView, seen by no one else): an open eye on it says so, a full eye marks the notebook viewed instead
 * of mine. Like the notebooks, the bands snap to their new place. A focus of the tutorial darkens them like the pieces
 * it does not show (see useBandPlayedDown).
 */
export const NotebookBands: FC = () => {
  const { t } = useTranslation()
  const context = useMaterialContext()
  const players = context.rules.players as PlayerColor[]
  const main = getMainPlayer(context)
  const me = getMe(context)
  const playedDown = useBandPlayedDown()
  return (
    <>
      {players.map((player) => {
        const { x, y, scale, rotation } = getNotebookPlacement(player, context)
        const width = BOARD_WIDTH * scale
        const above = (BOARD_HEIGHT * scale) / 2 + BAND_HEIGHT
        const placement = {
          left: `${-width / 2}em`,
          top: `${-above}em`,
          width: `${width}em`,
          transform: `rotate(${rotation}deg)`,
          transformOrigin: `${width / 2}em ${above}em`
        }
        return (
          <TableAnchor key={player} position={{ x, y }}>
            <div css={[turnedCss, playedDown(player) && transparencyShadowEffect]} style={placement}>
              {player === main ? (
                <NotebookBand player={player} eye={player !== me ? 'viewed' : undefined} />
              ) : (
                <PlayMoveButton move={MaterialMoveBuilder.changeView(player)} transient css={bandButtonCss} title={t('band.view', 'Show this notebook large')}>
                  <NotebookBand player={player} eye="view" />
                </PlayMoveButton>
              )}
            </div>
          </TableAnchor>
        )
      })}
    </>
  )
}

const turnedCss = css`
  position: absolute;
`

/** The band itself is the button: none of the look of the framework buttons */
const bandButtonCss = css`
  display: block;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0.35em 0.35em 0 0;
  background: none;
  box-shadow: none;
  font: inherit;
  font-size: 1em;
  height: auto;
  line-height: normal;
  color: inherit;
  cursor: pointer;

  &:hover > div,
  &:focus-visible > div {
    filter: brightness(1.15);
  }
`

/** Avatar, name and timer of the naturalist, then their score and the tokens of their notebook; the right end is left to the Darwin token */
const NotebookBand: FC<{ player: PlayerColor; eye?: 'view' | 'viewed' }> = ({ player, eye }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const name = usePlayerName(player)
  const notebook = new NotebookHelper(rules.game, player)
  const active = rules.isTurnToPlay(player)
  const darwin = notebook.hasDarwinToken
  const counters = [
    // The score so far, with the laurel of the rulebook: everything it counts is seen by all
    { image: victoryPoints, value: new ScoreHelper(rules.game, player).score, wide: true, edged: true },
    { image: guide, value: notebook.guides.length, round: true },
    { image: compass, value: notebook.compassCount },
    { image: publication, value: notebook.publications.length },
    { image: theoryBackImage(), value: notebook.theories.length, wide: true },
    ...(isCorrespondences(rules) ? [{ image: envelope, value: new EnglandHelper(rules.game).envelopeCount(player), wide: true }] : [])
  ]
  return (
    <div css={[bandCss, eye === 'view' && smallBandCss, active && activeCss, darwin && (eye === 'view' ? smallDarwinRoomCss : darwinRoomCss)]} style={{ backgroundColor: leather[player] }}>
      <Avatar playerId={player} css={avatarCss} />
      <TurnOrderSeal player={player} />
      <span css={nameCss}>{name}</span>
      {eye && <FontAwesomeIcon icon={eye === 'viewed' ? faEye : faEyeOpen} css={eyeCss} />}
      {active && <FontAwesomeIcon icon={faHourglassHalf} css={hourglassCss} title={t('band.active', 'Has to play')} />}
      <PlayerTimer playerId={player} css={timerCss} />
      <span css={countersCss}>
        {counters.map(({ image, value, round, wide, edged }) => (
          <span key={image} css={counterCss}>
            <img src={image} alt="" css={[iconCss, round && roundIconCss, wide && wideIconCss, edged && edgedIconCss]} />
            {value}
          </span>
        ))}
      </span>
    </div>
  )
}

/** The avatar, larger than the band: see avatarCss */
const AVATAR_SIZE = 1.9

const bandCss = css`
  width: 100%;
  height: ${BAND_HEIGHT}em;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 0.35em;
  position: relative;
  padding: 0 0.4em 0 ${AVATAR_SIZE - 0.15}em;
  border-radius: 0.35em 0.35em 0 0;
  color: #f4ead6;
  font-size: 1em;
  white-space: nowrap;
  /* The avatar overflows the top left corner; the name is cut with an ellipsis on its own */
  overflow: visible;
  box-shadow: inset 0 -0.08em 0 rgba(0, 0, 0, 0.35);
`

/** The Darwin token straddles the right end of the band of its owner */
const darwinRoomCss = css`
  padding-right: 2.8em;
`

/**
 * The band of a smaller notebook is as narrow as it: its content is drawn smaller, for the name to keep its room beside
 * the timer and the counters. The band keeps its height, the Darwin token its size.
 */
const SMALL_BAND = 0.8

const smallBandCss = css`
  font-size: ${SMALL_BAND}em;
  height: ${BAND_HEIGHT / SMALL_BAND}em;
`

const smallDarwinRoomCss = css`
  padding-right: ${2.8 / SMALL_BAND}em;
`

/** Whose turn it is: a steady golden halo around the band */
const activeCss = css`
  overflow: visible;
  box-shadow:
    0 0 0 0.1em #ffd66b,
    0 0 0.7em 0.2em rgba(255, 200, 70, 0.85);
`

/**
 * The avatar is drawn larger than the band and overflows its top left corner (validated mockup S1), edged with paper to
 * stand out from the band and the table; its room is kept by the padding of the band (AVATAR_SIZE)
 */
const avatarCss = css`
  position: absolute;
  left: -0.3em;
  top: -0.45em;
  width: ${AVATAR_SIZE}em;
  height: ${AVATAR_SIZE}em;
  border-radius: 50%;
  background: #f4ead6;
  box-shadow:
    0 0 0 0.07em #f8efd9,
    0 0.06em 0.15em 0.04em rgba(20, 12, 4, 0.6);
  z-index: 1;
`

const nameCss = css`
  font-size: 0.7em;
  flex-shrink: 1;
  /* A name is cut last: room for about 6 letters before the counters give way */
  min-width: 4em;
  font-weight: bold;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
`

const eyeCss = css`
  font-size: 0.65em;
  flex-shrink: 0;
  opacity: 0.9;
`

const hourglassCss = css`
  font-size: 0.85em;
  color: #ffd66b;
  flex-shrink: 0;
`

const timerCss = css`
  font-size: 0.6em;
  opacity: 0.85;
  flex-shrink: 0;
`

const countersCss = css`
  margin-left: auto;
  display: flex;
  gap: 0.35em;
  font-size: 0.62em;
  font-weight: bold;
  flex-shrink: 0;
`

const counterCss = css`
  display: inline-flex;
  align-items: center;
  gap: 0.15em;
`

const iconCss = css`
  height: 1.5em;
  width: 1.3em;
  object-fit: contain;
`

const roundIconCss = css`
  border-radius: 50%;
  object-fit: cover;
`

/**
 * The red laurel of the score, edged with the paper tone of the band to stand out on the leather: drawn by the browser at
 * the resolution of the screen, the edge stays sharp at any zoom (an edge in the small image of the rulebook blurs)
 */
const edgedIconCss = css`
  filter: drop-shadow(0 0 0.04em #f4ead6) drop-shadow(0 0 0.04em #f4ead6);
`

const wideIconCss = css`
  width: 2em;
`
