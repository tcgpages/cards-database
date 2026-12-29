import { Card } from "../../../interfaces"
import Set from "../SMH"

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
				cardmarket: 565009,
				tcgplayer: 599348,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
