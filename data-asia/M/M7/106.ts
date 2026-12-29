import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "シャドー悪エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、悪エネルギー1個ぶんとしてはたらく。\nこのカードをつけている悪ポケモンは、ベンチにいるかぎり、相手のワザのダメージを受けない。",
	},

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735492 },
		},
	],
	regulationMark: "J",
	rarity: "Ultra Rare",
}

export default card
