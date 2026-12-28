import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ダブル無色エネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、無エネルギー2個ぶんとしてはたらく。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563103,
				tcgplayer: 605207,
			},
		},
	],
	rarity: "None",
}

export default card
