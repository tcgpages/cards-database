import { Card } from "../../../interfaces"
import Set from "../SMG"

const card: Card = {
	set: Set,
	name: { ja: "ニンジャごっこ" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の場のたねポケモンを1匹選ぶ。その後、自分の山札からたねポケモンを1枚選び、そのポケモンと入れ替える（ついているカード・ダメカン・特殊状態・かかっている効果などは、すべて引きつぐ）。そして、入れ替えたポケモンを山札にもどし、山札を切る。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565042 },
		},
	],
	rarity: "None",
}

export default card
