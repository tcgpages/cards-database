import { Card } from "../../../interfaces"
import Set from "../XY1b"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564487,
				tcgplayer: 603160,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564487,
				tcgplayer: 603160,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
