import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ピチュー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",
	level: 8,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「ピカチュウ」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "でんきだまり" },
			cost: [],
			effect: { ja: "自分のトラッシュの雷エネルギーを4枚まで選び、相手プレイヤーに見せてから、手札に加える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690582,
				tcgplayer: 608196,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690582,
				tcgplayer: 608196,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [172],
}

export default card
