import { Avatar, MaterialLogProps } from '@gamepark/react-game'
import { MaterialGame, StartPlayerTurn } from '@gamepark/rules-api'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { FC } from 'react'
import { leather } from '../../panels/leather'
import { Who } from '../LogLinks'
import { nameCss, pinCss } from '../logs.css'

/** A stop of the voyage: the turn of a naturalist begins */
const Stop: FC<{ player: PlayerColor }> = ({ player }) => (
  <>
    <Avatar playerId={player} css={pinCss(leather[player])} />
    <span css={nameCss}>
      <Who player={player} />
    </span>
  </>
)

/** The first stop: the game given is the current one, whose turn may be over (end of the game) */
export const FirstStopLog: FC<{ game: MaterialGame }> = ({ game }) =>
  game.rule?.player !== undefined ? <Stop player={game.rule.player as PlayerColor} /> : null

export const StopLog: FC<MaterialLogProps<StartPlayerTurn>> = ({ move }) => <Stop player={move.player as PlayerColor} />
