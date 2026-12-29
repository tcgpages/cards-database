import { Card } from "../../../interfaces"
import Set from "../XYA"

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
				cardmarket: 564301,
				tcgplayer: 605081,
			},
		},
	],
	rarity: "None",
}

export default card
