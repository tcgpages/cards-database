import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "テッカニン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ツチニン" },

	attacks: [
		{
			name: { ja: "クイックタッチ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784325,
				tcgplayer: 612989,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784325,
				tcgplayer: 612989,
			},
		},
	],
	rarity: "Rare",
	dexId: [291],
}

export default card
