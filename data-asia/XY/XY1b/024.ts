import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "フシデ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "頭と 尻尾の 触角で まわりの 様子を 探る。 非常に 凶暴な 性格。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくばり" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564451,
				tcgplayer: 603198,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564451,
				tcgplayer: 603198,
			},
		},
	],
	rarity: "Common",
	dexId: [543],
}

export default card
