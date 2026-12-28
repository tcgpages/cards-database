import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ツインエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、ポケモンについているかぎり、無エネルギー2個ぶんとしてはたらく。\n「ポケモンV・GX」についているなら、無エネルギー1個ぶんとしてはたらく。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482329,
				tcgplayer: 595034,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
