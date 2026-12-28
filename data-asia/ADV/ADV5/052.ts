import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "サイホーン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にどづき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784061,
				tcgplayer: 612491,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784061,
				tcgplayer: 612491,
			},
		},
	],
	rarity: "Common",
	dexId: [111],
}

export default card
