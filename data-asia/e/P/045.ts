import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ピチュー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],
	stage: "Baby",

	attacks: [
		{
			name: { ja: "ヒールリンク" },
			damage: 10,
			cost: ["Lightning"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613719,
				cardmarket: 571235,
			},
		},
	],
	rarity: "Promo",
	dexId: [172],
}

export default card
