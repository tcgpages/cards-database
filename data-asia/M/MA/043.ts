import { Card } from "../../../interfaces"
import Set from "../MA"

const card: Card = {
	set: Set,
	name: { ja: "プリズムエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー1個ぶんとしてはたらく。\nたねポケモンについているなら、すべてのタイプのエネルギー1個ぶんとしてはたらく。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 737411 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
