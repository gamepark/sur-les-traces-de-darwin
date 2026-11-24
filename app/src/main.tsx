import { SurLesTracesDeDarwinOptionsSpecV2 } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinOptions'
import { SurLesTracesDeDarwinBot } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinBot'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { SurLesTracesDeDarwinSetup } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinSetup'
import { GameProvider } from '@gamepark/react-game'
import { MaterialGame } from '@gamepark/rules-api'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { gameAnimations } from './animations/GameAnimations'
import { App } from './App'
import { Locators } from './locators/Locators'
import { rulesHelp } from './material/help/rulesHelp'
import { Material } from './material/Material'
import { DarwinLogs } from './logs/DarwinLogs'
import { DarwinScoring } from './scoring/DarwinScoring'
import { theme } from './theme'
import { Tutorial } from './tutorial/Tutorial'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider
      game="sur-les-traces-de-darwin"
      Rules={SurLesTracesDeDarwinRules}
      optionsSpec={SurLesTracesDeDarwinOptionsSpecV2}
      GameSetup={SurLesTracesDeDarwinSetup}
      material={Material}
      locators={Locators}
      animations={gameAnimations}
      theme={theme}
      scoring={new DarwinScoring()}
      logs={new DarwinLogs()}
      rulesHelp={rulesHelp}
      tutorial={new Tutorial()}
      ai={(game: MaterialGame, player: PlayerColor) => Promise.resolve(new SurLesTracesDeDarwinBot(player).run(game))}
    >
      <App />
    </GameProvider>
  </StrictMode>
)
