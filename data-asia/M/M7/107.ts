import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "マグネット鋼エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、ポケモンについているかぎり、鋼エネルギー1個ぶんとしてはたらく。\nこのカードをつけている鋼ポケモンは、にげるためのエネルギーが、すべてなくなる。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735493 },
		},
	],
	regulationMark: "J",
	rarity: "Ultra Rare",
}

export default card
