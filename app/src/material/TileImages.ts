import { Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { byEdition } from './edition'

/** The file of each tile, the same in both editions */
const tileFiles: Record<Tile, string> = {
  [Tile.HyacinthMacaw]: 'animals/hyacinth-macaw',
  [Tile.AndeanCondor]: 'animals/andean-condor',
  [Tile.GreatWhitePelican]: 'animals/great-white-pelican',
  [Tile.KeelBilledToucan]: 'animals/keel-billed-toucan',
  [Tile.Llama]: 'animals/llama',
  [Tile.Moose]: 'animals/moose',
  [Tile.PaleThroatedSloth]: 'animals/pale-throated-sloth',
  [Tile.Raccoon]: 'animals/raccoon',
  [Tile.GreenIguana]: 'animals/green-iguana',
  [Tile.CoralSnake]: 'animals/coral-snake',
  [Tile.GoldTegu]: 'animals/gold-tegu',
  [Tile.AlligatorSnappingTurtle]: 'animals/alligator-snapping-turtle',
  [Tile.SeventeenYearLocust]: 'animals/seventeen-year-locust',
  [Tile.FireAnt]: 'animals/fire-ant',
  [Tile.Monarch]: 'animals/monarch',
  [Tile.BuryingBeetle]: 'animals/burying-beetle',
  [Tile.Ostrich]: 'animals/ostrich',
  [Tile.GreyParrot]: 'animals/grey-parrot',
  [Tile.Lovebird]: 'animals/lovebird',
  [Tile.HoodedVulture]: 'animals/hooded-vulture',
  [Tile.AfricanBushElephant]: 'animals/african-bush-elephant',
  [Tile.Giraffe]: 'animals/giraffe',
  [Tile.Lion]: 'animals/lion',
  [Tile.Okapi]: 'animals/okapi',
  [Tile.Chameleon]: 'animals/chameleon',
  [Tile.NileCrocodile]: 'animals/nile-crocodile',
  [Tile.BlackMamba]: 'animals/black-mamba',
  [Tile.ArmadilloGirdledLizard]: 'animals/armadillo-girdled-lizard',
  [Tile.OrangeBaboonTarantula]: 'animals/orange-baboon-tarantula',
  [Tile.Cricket]: 'animals/cricket',
  [Tile.TsetseFly]: 'animals/tsetse-fly',
  [Tile.Termite]: 'animals/termite',
  [Tile.EasternImperialEagle]: 'animals/eastern-imperial-eagle',
  [Tile.GoldenPheasant]: 'animals/golden-pheasant',
  [Tile.JapaneseCrane]: 'animals/japanese-crane',
  [Tile.BluePeafowl]: 'animals/blue-peafowl',
  [Tile.SumatranOrangutan]: 'animals/sumatran-orangutan',
  [Tile.GiantPanda]: 'animals/giant-panda',
  [Tile.IndianRhinoceros]: 'animals/indian-rhinoceros',
  [Tile.BengalTiger]: 'animals/bengal-tiger',
  [Tile.IndianCobra]: 'animals/indian-cobra',
  [Tile.FlyingDragon]: 'animals/flying-dragon',
  [Tile.Gharial]: 'animals/gharial',
  [Tile.TokayGecko]: 'animals/tokay-gecko',
  [Tile.AtlasMoth]: 'animals/atlas-moth',
  [Tile.GlobeSkimmer]: 'animals/globe-skimmer',
  [Tile.Mantis]: 'animals/mantis',
  [Tile.Scorpion]: 'animals/scorpion',
  [Tile.SouthernCassowary]: 'animals/southern-cassowary',
  [Tile.Emu]: 'animals/emu',
  [Tile.Kiwi]: 'animals/kiwi',
  [Tile.LittlePenguin]: 'animals/little-penguin',
  [Tile.RedKangaroo]: 'animals/red-kangaroo',
  [Tile.Koala]: 'animals/koala',
  [Tile.Platypus]: 'animals/platypus',
  [Tile.Wombat]: 'animals/wombat',
  [Tile.SaltwaterCrocodile]: 'animals/saltwater-crocodile',
  [Tile.KomodoDragon]: 'animals/komodo-dragon',
  [Tile.InlandTaipan]: 'animals/inland-taipan',
  [Tile.GreenSeaTurtle]: 'animals/green-sea-turtle',
  [Tile.FunnelWebSpider]: 'animals/funnel-web-spider',
  [Tile.PhillipIslandCentipede]: 'animals/phillip-island-centipede',
  [Tile.GoliathStickInsect]: 'animals/goliath-stick-insect',
  [Tile.GiantGippslandEarthworm]: 'animals/giant-gippsland-earthworm',
  [Tile.CharlesDarwin]: 'characters/charles-darwin',
  [Tile.RobertFitzRoy]: 'characters/robert-fitzroy',
  [Tile.JohnHenslow]: 'characters/john-henslow',
  [Tile.RobertMcCormick]: 'characters/robert-mccormick',
  [Tile.ConradMartens]: 'characters/conrad-martens'
}

const english = import.meta.glob<string>('../images/tiles/*/*.jpg', { eager: true, import: 'default' })
const french = import.meta.glob<string>('../images/fr/tiles/*/*.jpg', { eager: true, import: 'default' })

const imagesOf = (files: Record<string, string>, folder: string) =>
  Object.fromEntries(Object.entries(tileFiles).map(([tile, file]) => [tile, files[`../images/${folder}${file}.jpg`]])) as Record<Tile, string>

export const tileImages = imagesOf(english, 'tiles/')
export const frenchTileImages = imagesOf(french, 'fr/tiles/')

/** The image of a tile in the edition of the language played */
export const tileImage = (tile: Tile) => byEdition(tileImages, frenchTileImages)[tile]
