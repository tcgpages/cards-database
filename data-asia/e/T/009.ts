import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "アリゲイツ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ワニノコ" },

	attacks: [
		{
			name: { ja: "かじりつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "なみのり" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613956,
				cardmarket: 571139,
			},
		},
	],
	rarity: "Promo",
	dexId: [159],
}

export default card
