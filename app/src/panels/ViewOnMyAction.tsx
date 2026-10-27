import { useActions, useAutoViewOnDrag, usePlay, usePlayerId, useRules } from '@gamepark/react-game'
import { MaterialMoveBuilder } from '@gamepark/rules-api'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, useEffect, useRef } from 'react'

/**
 * When I act while looking at another notebook, my own notebook comes back large: as soon as I drag a piece, and when an
 * action of mine is played (a seal button). The turns of the others never change the view.
 * The view is a transient display move, seen by no one else: the framework's useAutoViewOnDrag plays it the same way.
 */
export const ViewOnMyAction: FC = () => {
  const me = usePlayerId<PlayerColor>()
  const rules = useRules<SurLesTracesDeDarwinRules>()
  const play = usePlay()
  const actions = useActions()
  const viewingOther = me !== undefined && rules?.game.view !== undefined && rules.game.view !== me

  useAutoViewOnDrag((player) => (viewingOther ? player : undefined))

  const known = useRef(actions?.length ?? 0)
  useEffect(() => {
    const count = actions?.length ?? 0
    const last = actions?.[count - 1]
    const isNew = count > known.current
    known.current = count
    if (isNew && last && !last.local && last.playerId === me && viewingOther) {
      play(MaterialMoveBuilder.changeView(me), { transient: true })
    }
  }, [actions, me, viewingOther, play])

  return null
}
