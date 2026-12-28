import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "レインボーエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードを手札からポケモンにつけたとき、そのポケモンにダメカンを1個のせる。このカードは、ポケモンについているかぎり、すべてのタイプのエネルギー1個ぶんとしてはたらく。\nポケモンについていないなら、無エネルギー1個ぶんとしてはたらく。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598175,
				cardmarket: 468864,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
