import { DevToolEntry } from '@gamepark/react-game'
import { FC } from 'react'

/**
 * Development only: load a saved game (app/public/test-states, played to the end by the bots on port 3100) with all its
 * moves, so that its journal can be read: every kind of entry is in one of them. Replaces the local game, like
 * game.new() does.
 */
const states = [
  { file: 'logs-base3', label: 'Journal · jeu de base, 3 joueurs' },
  { file: 'logs-ext4', label: 'Journal · Correspondances, 4 joueurs (documentation zoologique)' },
  { file: 'logs-ext4-return', label: 'Journal · Correspondances, 4 joueurs (Théorie rendue)' }
]

const GAME_KEY = 'sur-les-traces-de-darwin'

const loadState = async (file: string) => {
  const saved = await (await fetch(`/test-states/${file}.json`)).json()
  saved.monkeyOpponents = false
  saved.playerId = saved.players[0].id
  localStorage.setItem(GAME_KEY, JSON.stringify(saved))
  window.location.href = `?player=${saved.playerId}`
}

export const TestStates: FC = () => (
  <>
    {states.map(({ file, label }) => (
      <DevToolEntry key={file} icon="▶" label={label} desc={file} onClick={() => loadState(file)} />
    ))}
  </>
)
