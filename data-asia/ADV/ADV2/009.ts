import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "リリーラ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ねっこの化石" },

	attacks: [
		{
			name: { ja: "よびさます" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "タイムスパイラル" },
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784383,
				tcgplayer: 613552,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784383,
				tcgplayer: 613552,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [345],
}

export default card
