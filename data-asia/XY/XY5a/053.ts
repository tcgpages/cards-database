import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ビブラーバ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "羽を 激しく 振動させて 超音波を 発生。 気絶した 獲物を 消化液で 溶かす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナックラー" },

	attacks: [
		{
			name: { ja: "すなかけ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ちょうしんどう" },
			damage: 60,
			cost: ["Grass", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563887,
				tcgplayer: 603717,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563887,
				tcgplayer: 603717,
			},
		},
	],
	rarity: "Common",
	dexId: [329],
}

export default card
