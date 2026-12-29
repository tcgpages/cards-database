import { Card } from "../../../interfaces"
import Set from "../BKB"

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
			thirdParty: {
				tcgplayer: 604950,
				cardmarket: 568030,
			},
		},
	],
	rarity: "None",
}

export default card
