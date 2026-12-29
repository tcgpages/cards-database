import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "リリーラ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ねっこの化石" },

	attacks: [
		{
			name: { ja: "ドわすれ" },
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784210 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784210,
				tcgplayer: 612864,
			},
		},
	],
	rarity: "Rare",
	dexId: [345],
}

export default card
