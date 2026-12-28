import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "エネコ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "いやしのすず" },
			cost: [],
			effect: { ja: "自分のポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678675,
				tcgplayer: 607039,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678675,
				tcgplayer: 607039,
			},
		},
	],
	rarity: "Common",
	dexId: [300],
}

export default card
