import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "アロマ草エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、草エネルギー1個ぶんとしてはたらく。\nこのカードをつけている草ポケモンは、特殊状態にならず、受けている特殊状態は、すべて回復する。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571912 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
