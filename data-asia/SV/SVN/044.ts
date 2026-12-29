import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ルミナスエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、すべてのタイプのエネルギー1個ぶんとしてはたらく。\nこのカードをつけているポケモンに、このカード以外の特殊エネルギーがついているなら、無エネルギー1個ぶんとしてはたらく。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807586,
				tcgplayer: 676143,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
