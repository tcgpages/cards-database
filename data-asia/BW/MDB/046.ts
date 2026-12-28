import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "ブレンドエネルギー 水雷闘鋼" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、無エネルギー1個ぶんとしてはたらく。ポケモンについているかぎり、水雷闘鋼の4つのタイプのエネルギー1個ぶんとしてはたらく。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604787,
				cardmarket: 568258,
			},
		},
	],
	rarity: "None",
}

export default card
