import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ハイド悪エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、ポケモンについているかぎり、悪エネルギー1個ぶんとしてはたらく。\nこのカードをつけている悪ポケモンのにげるためのエネルギーは、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568805 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
