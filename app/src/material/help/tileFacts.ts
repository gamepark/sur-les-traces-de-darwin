import { Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'

/**
 * What the appendix of the game tells about each animal, and the rulebook (p. 12) about each character: the English
 * texts are the defaults of the translations (keys tile.<id>.name and tile.<id>.story). The Latin name and the size are
 * printed on the tile and are not translated.
 */
export type AnimalFacts = { name: string; latin: string; size: string; story: string }
export type CharacterFacts = { name: string; occupation: string; dates: string; story: string }

export const animalFacts: Partial<Record<Tile, AnimalFacts>> = {
  [Tile.HyacinthMacaw]: { name: 'Hyacinth macaw', latin: 'Anodorhynchus hyacinthinus', size: '100 cm', story: 'The largest parrot in the world, with a beak strong enough to crack nuts. It also uses it as a third foot to climb.' },
  [Tile.AndeanCondor]: { name: 'Andean condor', latin: 'Vultur gryphus', size: '300–350 cm', story: 'The largest bird of prey in the world nests between 3,000 and 5,000 m and can glide some 170 km without a wingbeat.' },
  [Tile.GreatWhitePelican]: { name: 'Great white pelican', latin: 'Pelecanus erythrorhynchos', size: '130–180 cm', story: 'The pouch under its beak scoops up fish, feeds its young and even helps it keep cool.' },
  [Tile.KeelBilledToucan]: { name: 'Keel-billed toucan', latin: 'Ramphastos sulfuratus', size: '51 cm', story: 'It lives in small flocks roosting in tree holes. Playful, toucans duel with their bills or toss fruit into each other’s beaks.' },
  [Tile.Llama]: { name: 'Llama', latin: 'Lama glama', size: '100–125 cm', story: 'Andean farmers rely on llamas to guard their flocks: their keen sense of smell detects approaching cougars.' },
  [Tile.Moose]: { name: 'Moose', latin: 'Alces americanus', size: '160–230 cm', story: 'The only deer that browses underwater plants: it can dive 5 m deep and hold its breath for a minute.' },
  [Tile.PaleThroatedSloth]: { name: 'Pale-throated sloth', latin: 'Bradypus tridactylus', size: '45–75 cm', story: 'Clumsy on the ground, it swims three times faster than it crawls and can hold its breath for 14 minutes.' },
  [Tile.Raccoon]: { name: 'Raccoon', latin: 'Procyon lotor', size: '80 cm', story: 'Its brain is as dense in neurons as a primate’s: raccoons can open locks, even reversed ones.' },
  [Tile.GreenIguana]: { name: 'Green iguana', latin: 'Iguana iguana', size: '150 cm', story: 'It spends 96 % of its time doing nothing, 3 % looking for a mate and only 1 % looking for food.' },
  [Tile.CoralSnake]: { name: 'Coral snake', latin: 'Micrurus surinamensis', size: '80–100 cm', story: 'Its bright colours warn predators: its neurotoxic venom paralyses the brain.' },
  [Tile.GoldTegu]: { name: 'Gold tegu', latin: 'Tupinambis teguixin', size: '100–120 cm', story: 'One of the largest lizards of South America whips with its long tail and loves crocodile eggs.' },
  [Tile.AlligatorSnappingTurtle]: { name: 'Alligator snapping turtle', latin: 'Macrochelys temminckii', size: '65–75 cm', story: 'It cannot pull its head into its shell, but has a hooked beak and can stay underwater for 50 minutes.' },
  [Tile.SeventeenYearLocust]: { name: '17-year locust', latin: 'Magicicada septendecim', size: '3–4 cm', story: 'Its nymph spends 17 years underground, a cycle that keeps it out of step with its predators.' },
  [Tile.FireAnt]: { name: 'Fire ant', latin: 'Solenopsis invicta', size: '0.6 cm', story: 'Fire ants sting rather than bite, and their pheromones draw hundreds of others to the prey.' },
  [Tile.Monarch]: { name: 'Monarch', latin: 'Danaus plexippus', size: '8–12 cm', story: 'Millions of monarchs fly from Canada to Mexico every year, over several generations.' },
  [Tile.BuryingBeetle]: { name: 'Burying beetle', latin: 'Nicrophorus americanus', size: '2 cm', story: 'It buries small carcasses to feed its larvae and keep the flies away.' },
  [Tile.Ostrich]: { name: 'Ostrich', latin: 'Struthio camelus', size: '175–275 cm', story: 'The largest bird in the world cannot fly, but runs at 40 km/h for half an hour, with sprints at 90 km/h.' },
  [Tile.GreyParrot]: { name: 'Grey parrot', latin: 'Psittacus erithacus', size: '35–42 cm', story: 'Alex, the most studied grey parrot, used 150 words and was the first animal to ask a question.' },
  [Tile.Lovebird]: { name: 'Lovebird', latin: 'Agapornis', size: '13–18 cm', story: 'Its name means « loving bird » in Greek, but, contrary to the legend, it survives its partner.' },
  [Tile.HoodedVulture]: { name: 'Hooded vulture', latin: 'Necrosyrtes monachus', size: '70 cm', story: 'By eating carcasses and droppings, it rids its ecosystem of parasites and diseases.' },
  [Tile.AfricanBushElephant]: { name: 'African bush elephant', latin: 'Loxodonta africana', size: '650–750 cm', story: 'Too heavy for its bones, it is the only animal unable to jump, and the only mammal with four knees.' },
  [Tile.Giraffe]: { name: 'Giraffe', latin: 'Giraffa camelopardalis', size: '400–550 cm', story: 'The male tastes the female’s urine to know whether she is receptive.' },
  [Tile.Lion]: { name: 'Lion', latin: 'Panthera leo leo', size: '170–250 cm', story: 'The females hunt in packs; a lion’s roar can be heard 8 km away.' },
  [Tile.Okapi]: { name: 'Okapi', latin: 'Okapia johnstoni', size: '180 cm', story: 'So shy it was discovered only in 1901, it is a close relative of the giraffe, not of the zebra.' },
  [Tile.Chameleon]: { name: 'Chameleon', latin: 'Chamaeleo chamaeleon', size: '25–45 cm', story: 'It changes colour to show its emotions rather than to hide: red when it is afraid or angry.' },
  [Tile.NileCrocodile]: { name: 'Nile crocodile', latin: 'Crocodylus niloticus', size: '350–500 cm', story: 'The Egyptian plover would clean its teeth, and the crocodile would protect the bird’s nest in return.' },
  [Tile.BlackMamba]: { name: 'Black mamba', latin: 'Dendroaspis polylepis', size: '250–400 cm', story: 'Not black but grey-green, only the inside of its mouth is black. It is the fastest snake in the world.' },
  [Tile.ArmadilloGirdledLizard]: { name: 'Armadillo girdled lizard', latin: 'Ouroborus cataphractus', size: '50 cm', story: 'Threatened, it rolls into a ball with its tail in its mouth: maybe the origin of the Ouroboros.' },
  [Tile.OrangeBaboonTarantula]: { name: 'Orange baboon tarantula', latin: 'Pterinochilus murinus', size: '10–18 cm', story: 'One of the most aggressive spiders in Africa: disturbed, it raises its front legs, ready to bite.' },
  [Tile.Cricket]: { name: 'Cricket', latin: 'Caelifera', size: '2–8 cm', story: 'Alone it is harmless; in swarms of billions drawn by its pheromones, it ravages the crops.' },
  [Tile.TsetseFly]: { name: 'Tsetse fly', latin: 'Glossina', size: '1 cm', story: 'It avoids striped surfaces: it may explain why zebras have stripes.' },
  [Tile.Termite]: { name: 'Termite', latin: 'Termitoidea', size: '0.5 cm', story: 'In its colony every termite has its role: soldier, worker, breeder, and the queen.' },
  [Tile.EasternImperialEagle]: { name: 'Eastern imperial eagle', latin: 'Aquila heliaca', size: '68–87 cm', story: 'It glides for hours on thermals; pairs hunt together, one flushing the prey for the other.' },
  [Tile.GoldenPheasant]: { name: 'Golden pheasant', latin: 'Chrysolophus pictus', size: '80–115 cm', story: 'The smallest of the 52 pheasants guards its territory with metallic calls: maybe the model of the phoenix.' },
  [Tile.JapaneseCrane]: { name: 'Japanese crane', latin: 'Grus japonensis', size: '100–160 cm', story: 'Faithful for life, the couple courts in an elaborate dance; in Asia it stands for longevity.' },
  [Tile.BluePeafowl]: { name: 'Blue peafowl', latin: 'Pavo cristatus', size: '90–110 cm', story: 'National emblem of India, it can fly despite its train, and raises the alarm when tigers are near.' },
  [Tile.SumatranOrangutan]: { name: 'Sumatran orangutan', latin: 'Pongo abelii', size: '78–97 cm', story: 'Its name means « person of the forest » in Malay; its arms reach its ankles when it stands.' },
  [Tile.GiantPanda]: { name: 'Giant panda', latin: 'Ailuropoda melanoleuca', size: '150–180 cm', story: 'It naps for hours after eating, anywhere, even in the most improbable places.' },
  [Tile.IndianRhinoceros]: { name: 'Indian rhinoceros', latin: 'Rhinoceros unicornis', size: '330–370 cm', story: 'Its single horn appears at about six years; its tough skin looks like armour.' },
  [Tile.BengalTiger]: { name: 'Bengal tiger', latin: 'Panthera tigris tigris', size: '230–300 cm', story: 'Solitary and shy, it hides its prey under leaves; no two tigers have the same stripes.' },
  [Tile.IndianCobra]: { name: 'Indian cobra', latin: 'Naja naja', size: '140–220 cm', story: 'Deaf like every snake, it « tastes » the air with its forked tongue.' },
  [Tile.FlyingDragon]: { name: 'Flying dragon', latin: 'Draco volans', size: '19–23 cm', story: 'This lizard glides from tree to tree on skin stretched over its long ribs.' },
  [Tile.Gharial]: { name: 'Gharial', latin: 'Gavialis gangeticus', size: '300–600 cm', story: 'Its long narrow snout makes it a fish-eater; clumsy on land, it is powerful in the water.' },
  [Tile.TokayGecko]: { name: 'Tokay gecko', latin: 'Gekko gecko', size: '20–35 cm', story: 'Its two-syllable call, « to-kay », gives it its name and carries a hundred metres.' },
  [Tile.AtlasMoth]: { name: 'Atlas moth', latin: 'Attacus atlas', size: '20–30 cm', story: 'As big as a plate, it lives only a few days and cannot eat: its mouth is atrophied.' },
  [Tile.GlobeSkimmer]: { name: 'Globe skimmer', latin: 'Pantala flavescens', size: '4–5 cm', story: 'It holds the record of the longest insect migration: 18,000 km over several generations.' },
  [Tile.Mantis]: { name: 'Mantis', latin: 'Mantis religiosa', size: '6–8 cm', story: 'The female, larger than the male, sometimes devours him while they mate.' },
  [Tile.Scorpion]: { name: 'Scorpion', latin: 'Heterometrus spinifer', size: '10–13 cm', story: 'The mother carries her 20 to 30 young on her back until their first moult.' },
  [Tile.SouthernCassowary]: { name: 'Southern cassowary', latin: 'Casuarius casuarius', size: '120–180 cm', story: 'The third largest bird in the world is considered the most dangerous to people.' },
  [Tile.Emu]: { name: 'Emu', latin: 'Dromaius', size: '150–190 cm', story: 'In 1932, Australian farmers declared war on the emus… and the emus won.' },
  [Tile.Kiwi]: { name: 'Kiwi', latin: 'Apteryx', size: '35–65 cm', story: 'With no predator in New Zealand, it stayed on the ground, and evolution took its wings away.' },
  [Tile.LittlePenguin]: { name: 'Little penguin', latin: 'Eudyptula minor', size: '34–42 cm', story: 'It fishes by day and comes back to its colony at nightfall to feed its young.' },
  [Tile.RedKangaroo]: { name: 'Red kangaroo', latin: 'Macropus rufus', size: '120–180 cm', story: 'It can go months without drinking, and digs wells that water the whole bush.' },
  [Tile.Koala]: { name: 'Koala', latin: 'Phascolarctos cinereus', size: '60–85 cm', story: 'It sleeps 19 hours a day and never drinks: its name means « without water ».' },
  [Tile.Platypus]: { name: 'Platypus', latin: 'Ornithorhynchus anatinus', size: '40–50 cm', story: 'No other mammal has a beak: its Latin name means « bird snout ».' },
  [Tile.Wombat]: { name: 'Wombat', latin: 'Vombatus ursinus', size: '100 cm', story: 'It runs at 40 km/h when threatened, blocks its burrow with its armoured rump, and its droppings are cubes.' },
  [Tile.SaltwaterCrocodile]: { name: 'Saltwater crocodile', latin: 'Crocodylus porosus', size: '430–560 cm', story: 'The largest living reptile sleeps with one eye open.' },
  [Tile.KomodoDragon]: { name: 'Komodo dragon', latin: 'Varanus komodoensis', size: '260 cm', story: 'Nearly deaf and short-sighted, it finds its way by tasting the air with its tongue.' },
  [Tile.InlandTaipan]: { name: 'Inland taipan', latin: 'Oxyuranus microlepidotus', size: '200–360 cm', story: 'The most venomous land snake: one bite could kill a hundred people.' },
  [Tile.GreenSeaTurtle]: { name: 'Green sea turtle', latin: 'Chelonia mydas', size: '70–140 cm', story: 'The fastest of sea turtles reaches 35 km/h thanks to its flat shell.' },
  [Tile.FunnelWebSpider]: { name: 'Funnel-web spider', latin: 'Atrax robustus', size: '5–7 cm', story: 'Its venom is the most toxic to people in the world, and it lives near towns.' },
  [Tile.PhillipIslandCentipede]: { name: 'Phillip Island centipede', latin: 'Cormocephalus coynei', size: '15–25 cm', story: 'This venomous night hunter catches insects, small birds and geckos.' },
  [Tile.GoliathStickInsect]: { name: 'Goliath stick insect', latin: 'Eurycnema goliath', size: '20–25 cm', story: 'By day it does not hide: it just stays perfectly still on its branch.' },
  [Tile.GiantGippslandEarthworm]: { name: 'Giant Gippsland earthworm', latin: 'Megascolides australis', size: '60–80 cm', story: 'One of Australia’s 1,000 earthworms; its small isolated colonies make it vulnerable.' }
}

export const characterFacts: Partial<Record<Tile, CharacterFacts>> = {
  [Tile.CharlesDarwin]: { name: 'Charles Darwin', occupation: 'Naturalist', dates: '1809–1882', story: 'Aboard the Beagle at 22, he sailed around the world for five years and published On the Origin of Species in 1859.' },
  [Tile.RobertFitzRoy]: { name: 'Robert FitzRoy', occupation: 'Ship captain', dates: '1805–1865', story: 'He commanded the Beagle’s survey of the South American coasts, then became governor of New Zealand.' },
  [Tile.JohnHenslow]: { name: 'John Henslow', occupation: 'Botanist', dates: '1795–1861', story: 'Darwin’s teacher at Cambridge recommended him for the voyage and published his letters, making him famous.' },
  [Tile.RobertMcCormick]: { name: 'Robert McCormick', occupation: 'Doctor', dates: '1800–1890', story: 'The ship’s surgeon was the Beagle’s official naturalist, and later sailed in search of the South Pole.' },
  [Tile.ConradMartens]: { name: 'Conrad Martens', occupation: 'Painter', dates: '1801–1878', story: 'FitzRoy hired him in Montevideo to replace the ship’s ill artist; he settled in Australia for the rest of his life.' }
}
