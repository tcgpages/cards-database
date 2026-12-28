import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ナゾノクサ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "どくのこな" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698487,
				tcgplayer: 606916,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698487,
				tcgplayer: 606916,
			},
		},
	],
	rarity: "Common",
	dexId: [43],
}

export default card
