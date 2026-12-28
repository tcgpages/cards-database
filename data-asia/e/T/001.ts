import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "ブースター" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、「おもて」の数×10ダメージ。" },
		},
		{
			name: { ja: "バーストテール" },
			damage: 30,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613948,
				cardmarket: 571131,
			},
		},
	],
	rarity: "Promo",
	dexId: [136],
}

export default card
