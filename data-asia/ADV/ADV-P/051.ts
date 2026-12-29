import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "フシギダネ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "せいちょう" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札から草エネルギーを1枚選び出し、自分につける。" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613593,
				cardmarket: 571038,
			},
		},
	],
	rarity: "Promo",
	dexId: [1],
}

export default card
