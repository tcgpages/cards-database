import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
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
				cardmarket: 752371,
				tcgplayer: 588799,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
