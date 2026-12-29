import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "オーロラエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、手札からポケモンにつけるとき、自分の手札を1枚トラッシュしなければつけられない。\nこのカードは、ポケモンについているかぎり、すべてのタイプのエネルギー1個ぶんとしてはたらく。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568437 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
