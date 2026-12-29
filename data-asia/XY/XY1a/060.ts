import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "レインボーエネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードを手札からポケモンにつけたとき、そのポケモンにダメカンを1個のせる。このカードは、ポケモンについているかぎり、すべてのタイプのエネルギー1個ぶんとしてはたらく。\nポケモンについていないなら、無エネルギー1個ぶんとしてはたらく。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564550,
				tcgplayer: 603138,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564550,
				tcgplayer: 603138,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
