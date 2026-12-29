import { Card } from "../../../interfaces"
import Set from "../SMG"

const card: Card = {
	set: Set,
	name: { ja: "ダブル無色エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、無エネルギー2個ぶんとしてはたらく。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565022 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
