import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHK"

const card: Card = {
	set: localSets.ja,
	name: { ja: "リバーサルエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー1個ぶんとしてはたらく。\n自分のサイドの残り枚数が、相手のサイドの残り枚数より多いなら、このカードは、進化ポケモン（「ルールを持つポケモン」をのぞく）についているかぎり、すべてのタイプのエネルギー3個ぶんとしてはたらく。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752303,
				tcgplayer: 588748,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
