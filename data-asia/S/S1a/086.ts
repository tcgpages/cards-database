import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ツインエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、ポケモンについているかぎり、無エネルギー2個ぶんとしてはたらく。\n「ポケモンV・GX」についているなら、無エネルギー1個ぶんとしてはたらく。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570269 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
}

export default card
