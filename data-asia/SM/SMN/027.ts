import { Card } from "../../../interfaces"
import Set from "../SMN"

const card: Card = {
	set: Set,
	name: { ja: "カウンターエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは無エネルギー1個ぶんとしてはたらく。\nこのカードは、自分のポケモン（「ポケモンGX・EX」をのぞく）についているとき、自分のサイドの残り枚数が相手のサイドの残り枚数より多いなら、すべてのタイプのエネルギー2個ぶんとしてはたらく。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564772,
				tcgplayer: 596549,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
