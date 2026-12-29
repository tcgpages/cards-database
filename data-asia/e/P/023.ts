import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "バルキー" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 30,
	types: ["Fighting"],
	stage: "Baby",

	attacks: [
		{
			name: { ja: "エネパンチ" },
			damage: 10,
			cost: ["Fighting"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613738,
				cardmarket: 571210,
			},
		},
	],
	rarity: "Promo",
	dexId: [236],
}

export default card
