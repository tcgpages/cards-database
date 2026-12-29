import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "プラズマエネルギー" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	effect: { ja: "このカードは、無エネルギー1個ぶんとしてはたらく。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567588,
				tcgplayer: 602756,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567588,
				tcgplayer: 602756,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
