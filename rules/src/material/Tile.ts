export enum Ecosystem {
  America = 1,
  Africa,
  Asia,
  Oceania
}

export enum AnimalClass {
  Bird = 1,
  Mammal,
  Reptile,
  Arthropod
}

/**
 * The 64 Animal tiles and the 5 Character tiles, shuffled together in the box (rulebook p. 4).
 */
export enum Tile {
  // America
  HyacinthMacaw = 1,
  AndeanCondor,
  GreatWhitePelican,
  KeelBilledToucan,
  Llama,
  Moose,
  PaleThroatedSloth,
  Raccoon,
  GreenIguana,
  CoralSnake,
  GoldTegu,
  AlligatorSnappingTurtle,
  SeventeenYearLocust,
  FireAnt,
  Monarch,
  BuryingBeetle,
  // Africa
  Ostrich,
  GreyParrot,
  Lovebird,
  HoodedVulture,
  AfricanBushElephant,
  Giraffe,
  Lion,
  Okapi,
  Chameleon,
  NileCrocodile,
  BlackMamba,
  ArmadilloGirdledLizard,
  OrangeBaboonTarantula,
  Cricket,
  TsetseFly,
  Termite,
  // Asia
  EasternImperialEagle,
  GoldenPheasant,
  JapaneseCrane,
  BluePeafowl,
  SumatranOrangutan,
  GiantPanda,
  IndianRhinoceros,
  BengalTiger,
  IndianCobra,
  FlyingDragon,
  Gharial,
  TokayGecko,
  AtlasMoth,
  GlobeSkimmer,
  Mantis,
  Scorpion,
  // Oceania
  SouthernCassowary,
  Emu,
  Kiwi,
  LittlePenguin,
  RedKangaroo,
  Koala,
  Platypus,
  Wombat,
  SaltwaterCrocodile,
  KomodoDragon,
  InlandTaipan,
  GreenSeaTurtle,
  FunnelWebSpider,
  PhillipIslandCentipede,
  GoliathStickInsect,
  GiantGippslandEarthworm,
  // Correspondances expansion (a golden triangle in their top corner)
  ChileanFlamingo,
  GrizzlyBear,
  TimberRattlesnake,
  TitanBeetle,
  AfricanFishEagle,
  CommonHippopotamus,
  LeopardTortoise,
  MelonLadybird,
  GiantIbis,
  RedPanda,
  CrocodileMonitor,
  AsianGiantHornet,
  SouthIslandTakahe,
  TasmanianDevil,
  FrillNeckedLizard,
  CoconutCrab,
  // Characters
  CharlesDarwin = 101,
  RobertFitzRoy,
  JohnHenslow,
  RobertMcCormick,
  ConradMartens,
  // Correspondances expansion
  ThomasHuxley,
  JosephHooker,
  EmmaDarwin,
  AlfredWallace,
  AlexandrinaVictoria
}

/**
 * What a tile shows, read on the printed tiles (punchboard) with the glossary of the rulebook p. 6-7 and 12.
 * - discovery: VP at the end of the game while visible
 * - chart: a Chart icon, worth the number of Compasses at the end of the game while visible
 * - survey: take a Compass token (max 5)
 * - guides: hire that many Guides (max 2 owned); also the Guide icons counted by Chapter XIV
 * - emblematic: a crown: take the Darwin token; with the Correspondances expansion, move the Darwin token instead
 * - theory: take a Theory (Charles Darwin)
 * Correspondances expansion (rules p. 4-5, 8):
 * - correspondence: take that many Envelope tokens
 * - classification: draw that many Classification tokens from the bag
 * - publication: write a Publication (Alfred Wallace)
 * - theorySwap: swap one of your Theories with one on display (Emma Darwin)
 */
export type TileDescriptor = {
  ecosystem?: Ecosystem
  animalClass?: AnimalClass
  discovery?: number
  chart?: boolean
  survey?: boolean
  guides?: number
  emblematic?: boolean
  theory?: boolean
  correspondence?: number
  classification?: number
  publication?: boolean
  theorySwap?: boolean
}

const animal = (ecosystem: Ecosystem, animalClass: AnimalClass, bonus: Omit<TileDescriptor, 'ecosystem' | 'animalClass'> = {}): TileDescriptor => ({
  ecosystem,
  animalClass,
  ...bonus
})

const { America, Africa, Asia, Oceania } = Ecosystem
const { Bird, Mammal, Reptile, Arthropod } = AnimalClass

export const TileDescriptions: Record<Tile, TileDescriptor> = {
  [Tile.HyacinthMacaw]: animal(America, Bird, { discovery: 2 }),
  [Tile.AndeanCondor]: animal(America, Bird, { chart: true }),
  [Tile.GreatWhitePelican]: animal(America, Bird, { discovery: 3 }),
  [Tile.KeelBilledToucan]: animal(America, Bird, { survey: true, emblematic: true }),
  [Tile.Llama]: animal(America, Mammal, { discovery: 2 }),
  [Tile.Moose]: animal(America, Mammal, { guides: 1, emblematic: true }),
  [Tile.PaleThroatedSloth]: animal(America, Mammal, { chart: true }),
  [Tile.Raccoon]: animal(America, Mammal, { discovery: 1 }),
  [Tile.GreenIguana]: animal(America, Reptile, { discovery: 2 }),
  [Tile.CoralSnake]: animal(America, Reptile, { survey: true }),
  [Tile.GoldTegu]: animal(America, Reptile, { discovery: 3 }),
  [Tile.AlligatorSnappingTurtle]: animal(America, Reptile, { chart: true }),
  [Tile.SeventeenYearLocust]: animal(America, Arthropod, { chart: true }),
  [Tile.FireAnt]: animal(America, Arthropod, { discovery: 2 }),
  [Tile.Monarch]: animal(America, Arthropod, { discovery: 1, emblematic: true }),
  [Tile.BuryingBeetle]: animal(America, Arthropod, { survey: true }),

  [Tile.Ostrich]: animal(Africa, Bird, { discovery: 1, emblematic: true }),
  [Tile.GreyParrot]: animal(Africa, Bird, { discovery: 2 }),
  [Tile.Lovebird]: animal(Africa, Bird, { chart: true }),
  [Tile.HoodedVulture]: animal(Africa, Bird, { survey: true }),
  [Tile.AfricanBushElephant]: animal(Africa, Mammal, { discovery: 3 }),
  [Tile.Giraffe]: animal(Africa, Mammal, { discovery: 2 }),
  [Tile.Lion]: animal(Africa, Mammal, { survey: true }),
  [Tile.Okapi]: animal(Africa, Mammal, { chart: true }),
  [Tile.Chameleon]: animal(Africa, Reptile, { discovery: 2 }),
  [Tile.NileCrocodile]: animal(Africa, Reptile, { discovery: 1, emblematic: true }),
  [Tile.BlackMamba]: animal(Africa, Reptile, { guides: 1 }),
  [Tile.ArmadilloGirdledLizard]: animal(Africa, Reptile, { chart: true }),
  [Tile.OrangeBaboonTarantula]: animal(Africa, Arthropod, { discovery: 2, emblematic: true }),
  [Tile.Cricket]: animal(Africa, Arthropod, { survey: true }),
  [Tile.TsetseFly]: animal(Africa, Arthropod, { chart: true }),
  [Tile.Termite]: animal(Africa, Arthropod, { discovery: 3 }),

  [Tile.EasternImperialEagle]: animal(Asia, Bird, { guides: 1 }),
  [Tile.GoldenPheasant]: animal(Asia, Bird, { chart: true }),
  [Tile.JapaneseCrane]: animal(Asia, Bird, { discovery: 3 }),
  [Tile.BluePeafowl]: animal(Asia, Bird, { survey: true }),
  [Tile.SumatranOrangutan]: animal(Asia, Mammal, { chart: true }),
  [Tile.GiantPanda]: animal(Asia, Mammal, { discovery: 2 }),
  [Tile.IndianRhinoceros]: animal(Asia, Mammal, { survey: true }),
  [Tile.BengalTiger]: animal(Asia, Mammal, { discovery: 1, emblematic: true }),
  [Tile.IndianCobra]: animal(Asia, Reptile, { discovery: 2, emblematic: true }),
  [Tile.FlyingDragon]: animal(Asia, Reptile, { chart: true }),
  [Tile.Gharial]: animal(Asia, Reptile, { discovery: 3 }),
  [Tile.TokayGecko]: animal(Asia, Reptile, { survey: true }),
  [Tile.AtlasMoth]: animal(Asia, Arthropod, { chart: true }),
  [Tile.GlobeSkimmer]: animal(Asia, Arthropod, { discovery: 2 }),
  [Tile.Mantis]: animal(Asia, Arthropod, { discovery: 1, emblematic: true }),
  [Tile.Scorpion]: animal(Asia, Arthropod, { guides: 1 }),

  [Tile.SouthernCassowary]: animal(Oceania, Bird, { discovery: 1 }),
  [Tile.Emu]: animal(Oceania, Bird, { guides: 1, emblematic: true }),
  [Tile.Kiwi]: animal(Oceania, Bird, { discovery: 2 }),
  [Tile.LittlePenguin]: animal(Oceania, Bird, { chart: true }),
  [Tile.RedKangaroo]: animal(Oceania, Mammal, { survey: true, emblematic: true }),
  [Tile.Koala]: animal(Oceania, Mammal, { discovery: 2 }),
  [Tile.Platypus]: animal(Oceania, Mammal, { chart: true }),
  [Tile.Wombat]: animal(Oceania, Mammal, { discovery: 3 }),
  [Tile.SaltwaterCrocodile]: animal(Oceania, Reptile, { chart: true }),
  [Tile.KomodoDragon]: animal(Oceania, Reptile, { discovery: 1, emblematic: true }),
  [Tile.InlandTaipan]: animal(Oceania, Reptile, { discovery: 2 }),
  [Tile.GreenSeaTurtle]: animal(Oceania, Reptile, { survey: true }),
  [Tile.FunnelWebSpider]: animal(Oceania, Arthropod, { discovery: 3 }),
  [Tile.PhillipIslandCentipede]: animal(Oceania, Arthropod, { survey: true }),
  [Tile.GoliathStickInsect]: animal(Oceania, Arthropod, { chart: true }),
  [Tile.GiantGippslandEarthworm]: animal(Oceania, Arthropod, { guides: 1 }),

  // Correspondances expansion, read on its punchboard
  [Tile.ChileanFlamingo]: animal(America, Bird, { discovery: 1, correspondence: 1 }),
  [Tile.GrizzlyBear]: animal(America, Mammal, { survey: true }),
  [Tile.TimberRattlesnake]: animal(America, Reptile, { guides: 1, emblematic: true }),
  [Tile.TitanBeetle]: animal(America, Arthropod, { discovery: 1, classification: 1 }),
  [Tile.AfricanFishEagle]: animal(Africa, Bird, { discovery: 1, classification: 1 }),
  [Tile.CommonHippopotamus]: animal(Africa, Mammal, { guides: 1, emblematic: true }),
  [Tile.LeopardTortoise]: animal(Africa, Reptile, { survey: true }),
  [Tile.MelonLadybird]: animal(Africa, Arthropod, { discovery: 1, correspondence: 1 }),
  [Tile.GiantIbis]: animal(Asia, Bird, { discovery: 1, emblematic: true }),
  [Tile.RedPanda]: animal(Asia, Mammal, { discovery: 1, correspondence: 1 }),
  [Tile.CrocodileMonitor]: animal(Asia, Reptile, { discovery: 1, classification: 1 }),
  [Tile.AsianGiantHornet]: animal(Asia, Arthropod, { survey: true }),
  [Tile.SouthIslandTakahe]: animal(Oceania, Bird, { survey: true }),
  [Tile.TasmanianDevil]: animal(Oceania, Mammal, { discovery: 1, classification: 1 }),
  [Tile.FrillNeckedLizard]: animal(Oceania, Reptile, { discovery: 1, correspondence: 1 }),
  [Tile.CoconutCrab]: animal(Oceania, Arthropod, { discovery: 1, emblematic: true }),

  // Characters (rulebook p. 12)
  [Tile.CharlesDarwin]: { theory: true, guides: 1 },
  [Tile.RobertFitzRoy]: { guides: 2 },
  [Tile.JohnHenslow]: { survey: true, guides: 1 },
  [Tile.RobertMcCormick]: { discovery: 4, guides: 1 },
  [Tile.ConradMartens]: { chart: true, guides: 1 },
  // Correspondances expansion (rules p. 8)
  [Tile.ThomasHuxley]: { discovery: 2, classification: 1, guides: 1 },
  [Tile.JosephHooker]: { discovery: 4, correspondence: 1 },
  [Tile.EmmaDarwin]: { discovery: 2, theorySwap: true },
  [Tile.AlfredWallace]: { publication: true },
  [Tile.AlexandrinaVictoria]: { discovery: 3, emblematic: true }
}

export const isCharacter = (tile: Tile) => tile > 100

/** The tiles of the Correspondances expansion */
export const expansionTiles: Tile[] = [
  Tile.ChileanFlamingo,
  Tile.GrizzlyBear,
  Tile.TimberRattlesnake,
  Tile.TitanBeetle,
  Tile.AfricanFishEagle,
  Tile.CommonHippopotamus,
  Tile.LeopardTortoise,
  Tile.MelonLadybird,
  Tile.GiantIbis,
  Tile.RedPanda,
  Tile.CrocodileMonitor,
  Tile.AsianGiantHornet,
  Tile.SouthIslandTakahe,
  Tile.TasmanianDevil,
  Tile.FrillNeckedLizard,
  Tile.CoconutCrab,
  Tile.ThomasHuxley,
  Tile.JosephHooker,
  Tile.EmmaDarwin,
  Tile.AlfredWallace,
  Tile.AlexandrinaVictoria
]

export const isExpansionTile = (tile: Tile) => expansionTiles.includes(tile)
