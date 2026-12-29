import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ピチュー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],
	stage: "Baby",

	attacks: [
		{
			name: { ja: "エネパッチ" },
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
				tcgplayer: 613718,
				cardmarket: 571222,
			},
		},
	],
	rarity: "Promo",
	dexId: [172],
}

export default card
