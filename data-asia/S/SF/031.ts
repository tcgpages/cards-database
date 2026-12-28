import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "キャプチャーエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー1個ぶんとしてはたらく。\nこのカードを手札からポケモンにつけたとき、自分の山札からポケモンを1枚選び、ベンチに出す。そして山札を切る。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 534077,
				tcgplayer: 596160,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
