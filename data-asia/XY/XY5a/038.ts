import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ソルロック" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "昼間に 太陽エネルギーを たくわえる。 いつも 無表情。 相手の 考えを 読み取る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ソーラージェネレート" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から特殊エネルギーを2枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "はねとばす" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563872,
				tcgplayer: 603705,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563872,
				tcgplayer: 603705,
			},
		},
	],
	rarity: "Common",
	dexId: [338],
}

export default card
