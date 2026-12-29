import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "フォッコ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "小枝を 持ち歩き おやつがわりに ポリポリ 食べる。 耳から 熱気を 噴き出して 相手を 威嚇する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おにび" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "しっぽをふる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けたポケモンは、ワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562951,
				tcgplayer: 602893,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562951 },
		},
	],
	rarity: "Common",
	dexId: [653],
}

export default card
