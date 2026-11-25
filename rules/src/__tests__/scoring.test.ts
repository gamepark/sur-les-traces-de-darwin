import { MaterialMove } from '@gamepark/rules-api'
import { describe, expect, it } from 'vitest'
import { AdvancedPublication } from '../material/AdvancedPublication'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { Theory } from '../material/Theory'
import { Tile } from '../material/Tile'
import { PlayerColor } from '../PlayerColor'
import { ScoreHelper } from '../rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '../SurLesTracesDeDarwinRules'
import { newGame } from './utils'

const player = PlayerColor.Green

/** A notebook built from scratch: Green has nothing, the tiles are created where the test puts them */
const setupNotebook = () => {
  const rules = new SurLesTracesDeDarwinRules(newGame(2))
  const apply = (move: MaterialMove) => rules.play(move)
  apply(rules.material(MaterialType.Tile).player(player).deleteItemsAtOnce())
  apply(rules.material(MaterialType.Theory).player(player).deleteItemsAtOnce())
  const animal = (id: Tile, x: number, y: number, z = 0) => {
    const existing = rules.material(MaterialType.Tile).id(id)
    if (existing.length) apply(existing.deleteItem())
    apply(rules.material(MaterialType.Tile).createItem({ id, location: { type: LocationType.AnimalSpace, player, x, y, z } }))
  }
  const character = (id: Tile) => {
    const existing = rules.material(MaterialType.Tile).id(id)
    if (existing.length) apply(existing.deleteItem())
    apply(rules.material(MaterialType.Tile).createItem({ id, location: { type: LocationType.CharacterSpace, player } }))
  }
  const theory = (id: Theory) => apply(rules.material(MaterialType.Theory).createItem({ id, location: { type: LocationType.TheorySpace, player } }))
  const take = (type: MaterialType, supply: LocationType, location: LocationType, quantity: number) =>
    rules.material(type).location(supply).limit(quantity).moveItems({ type: location, player }).forEach(apply)
  return { rules, animal, character, theory, take }
}

describe('Scoring (rulebook p. 11)', () => {
  it('discoveries count the visible animals only, and Robert McCormick', () => {
    const { rules, animal, character } = setupNotebook()
    animal(Tile.GreatWhitePelican, 0, 0) // 3, covered
    animal(Tile.AndeanCondor, 0, 0, 1)
    animal(Tile.Ostrich, 1, 0) // 1
    character(Tile.RobertMcCormick) // 4
    expect(new ScoreHelper(rules.game, player).discoveries).toBe(5)
  })

  it('chart: Compasses × visible Chart icons, Conrad Martens included', () => {
    const { rules, animal, character } = setupNotebook()
    animal(Tile.Okapi, 1, 1)
    animal(Tile.ArmadilloGirdledLizard, 1, 2)
    animal(Tile.TsetseFly, 1, 3)
    character(Tile.ConradMartens)
    rules.play(rules.material(MaterialType.Compass).location(LocationType.CompassSupply).moveItem({ type: LocationType.SurveySpace, player }, 3))
    expect(new ScoreHelper(rules.game, player).chart).toBe(12)
  })

  it('publications are worth 5, the Darwin token 2', () => {
    const { rules, take } = setupNotebook()
    take(MaterialType.Publication, LocationType.PublicationSupply, LocationType.PublicationSpace, 2)
    const score = new ScoreHelper(rules.game, player)
    expect(score.publicationsScore).toBe(10)
    expect(score.darwinToken).toBe(0)
    expect(new ScoreHelper(rules.game, PlayerColor.Blue).darwinToken).toBe(2)
  })

  it('theories: classes and ecosystems count covered animals, emblematic animals count when visible', () => {
    const { rules, animal, theory } = setupNotebook()
    animal(Tile.Ostrich, 1, 0) // Africa, Bird, Emblematic
    animal(Tile.GreyParrot, 1, 0, 1) // Africa, Bird: covers the Ostrich
    animal(Tile.Okapi, 1, 1) // Africa
    animal(Tile.IndianCobra, 2, 2) // Asia, Reptile, Emblematic
    animal(Tile.Chameleon, 1, 2) // Africa, Reptile
    theory(Theory.DifficultiesOnTheory) // 4 African animals
    theory(Theory.Conclusion) // 1 visible Emblematic
    theory(Theory.Conclusion)
    theory(Theory.StruggleForExistence) // 2 Reptiles
    theory(Theory.Hybridism) // top left quarter: Ostrich, Grey parrot, Okapi = 3
    theory(Theory.MutualAffinities) // 6 theories
    const score = new ScoreHelper(rules.game, player)
    expect(score.theoriesScore).toBe(4 + 1 + 1 + 2 + 3 + 6)
  })

  it('Chapter XIV: 2 VP per visible Guide icon', () => {
    const { rules, animal, character, theory } = setupNotebook()
    character(Tile.RobertFitzRoy) // 2 icons
    animal(Tile.Moose, 0, 1) // 1 icon
    theory(Theory.MorphologyAndEmbryology)
    expect(new ScoreHelper(rules.game, player).theoriesScore).toBe(6)
  })
})

describe('Chapter XV (Recapitulation)', () => {
  it('2 VP per book: the Publications of the base game and the advanced ones of Correspondances', () => {
    const { rules, theory, take } = setupNotebook()
    take(MaterialType.Publication, LocationType.PublicationSupply, LocationType.PublicationSpace, 2)
    rules.play(rules.material(MaterialType.Publication).createItem({ id: AdvancedPublication.RedPanda, location: { type: LocationType.PublicationSpace, player } }))
    theory(Theory.Recapitulation)
    expect(new ScoreHelper(rules.game, player).theoriesScore).toBe(2 * 3)
  })
})
