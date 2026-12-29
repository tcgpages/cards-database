import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "ブレンドエネルギー 草炎超悪" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、無エネルギー1個ぶんとしてはたらく。ポケモンについているかぎり、草炎超悪の4つのタイプのエネルギー1個ぶんとしてはたらく。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604786 },
		},
	],
	rarity: "None",
}

export default card
