import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ミズゴロウ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613626,
				cardmarket: 570992,
			},
		},
	],
	rarity: "Promo",
	dexId: [258],
}

export default card
