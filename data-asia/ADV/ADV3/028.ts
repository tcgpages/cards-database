import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "キリンリキ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "シンクロサーチ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ブレイクインパクト" },
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784348,
				tcgplayer: 612998,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784348,
				tcgplayer: 612998,
			},
		},
	],
	rarity: "Rare",
	dexId: [203],
}

export default card
