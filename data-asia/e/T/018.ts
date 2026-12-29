import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "カイリュー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ハクリュー" },

	attacks: [
		{
			name: { ja: "スパイラルウインド" },
			damage: "40×",
			cost: ["Lightning", "Water", "Fighting"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613965,
				cardmarket: 571148,
			},
		},
	],
	rarity: "Promo",
	dexId: [149],
}

export default card
