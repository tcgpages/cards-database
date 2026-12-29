import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ダブル無色エネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、無エネルギー2個ぶんとしてはたらく。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562810,
				tcgplayer: 605628,
			},
		},
	],
	rarity: "None",
}

export default card
