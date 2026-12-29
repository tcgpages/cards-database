import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ヒート炎エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、ポケモンについているかぎり、炎エネルギー1個ぶんとしてはたらく。\nこのカードをつけている炎ポケモンの最大HPは「20」大きくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570344 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
