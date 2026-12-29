import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ルンパッパ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "ハスブレロ" },

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "30×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げオモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613617,
				cardmarket: 571009,
			},
		},
	],
	rarity: "Promo",
	dexId: [272],
}

export default card
