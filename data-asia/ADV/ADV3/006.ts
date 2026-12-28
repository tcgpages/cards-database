import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ヌケニン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "テッカニン" },

	attacks: [
		{
			name: { ja: "ダメージカース" },
			cost: ["Colorless"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784326,
				tcgplayer: 612977,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784326,
				tcgplayer: 612977,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [292],
}

export default card
