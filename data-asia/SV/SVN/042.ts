import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ジェットエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー1個ぶんとしてはたらく。\nこのカードを手札からベンチポケモンにつけたとき、このカードをつけたポケモンを、バトルポケモンと入れ替える。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807584,
				tcgplayer: 676144,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
