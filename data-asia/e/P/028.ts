import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ピチュー兄弟" },
	illustrator: "Sayuri Ichiishi",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],
	stage: "Baby",

	attacks: [
		{
			name: { ja: "ビリビリだいさくせん" },
			damage: 10,
			cost: ["Lightning", "Lightning"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613720,
				cardmarket: 571216,
			},
		},
	],
	rarity: "Promo",
	dexId: [172],
}

export default card
