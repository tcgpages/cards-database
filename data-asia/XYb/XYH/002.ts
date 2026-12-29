import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "フォッコ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "小枝を 持ち歩き おやつがわりに ポリポリ 食べる。 耳から 熱気を 噴き出して 相手を 威嚇する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さそいだす" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562865,
				tcgplayer: 605421,
			},
		},
	],
	rarity: "None",
	dexId: [653],
}

export default card
