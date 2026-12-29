import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "ガルーラ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "安全な 場所なら 子供も お腹の 袋から 出て 遊ぶ。 親は それを じっと 見守る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "チビパンチ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "メガトンパンチ" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562880,
				tcgplayer: 605429,
			},
		},
	],
	rarity: "None",
	dexId: [115],
}

export default card
