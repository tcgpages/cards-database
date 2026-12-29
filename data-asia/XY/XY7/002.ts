import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "クサイハナ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "口から たれている ミツは ２キロ 離れていても 鼻が まがるほど 猛烈に くさい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナゾノクサ" },

	attacks: [
		{
			name: { ja: "よだれ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563514,
				tcgplayer: 603925,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563514 },
		},
	],
	rarity: "Common",
	dexId: [44],
}

export default card
