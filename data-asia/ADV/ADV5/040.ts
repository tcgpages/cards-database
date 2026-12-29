import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じゅうでん" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ボールアタック" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784044,
				tcgplayer: 612485,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784044,
				tcgplayer: 612485,
			},
		},
	],
	rarity: "Common",
	dexId: [100],
}

export default card
