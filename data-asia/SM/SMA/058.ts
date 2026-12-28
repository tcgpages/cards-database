import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "ダブル無色エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、無エネルギー2個ぶんとしてはたらく。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565210,
				tcgplayer: 597615,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
