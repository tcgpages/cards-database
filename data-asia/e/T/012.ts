import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "カメール" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ゼニガメ" },

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 20,
			cost: ["Water"],
		},
		{
			name: { ja: "こうそくスピン" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613959,
				cardmarket: 571142,
			},
		},
	],
	rarity: "Promo",
	dexId: [8],
}

export default card
