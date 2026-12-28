import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "スーパーポケモン回収" },
	illustrator: "Wataru Kawahara",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分のポケモン1匹と、ついているすべてのカードを、手札にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669147,
				tcgplayer: 608704,
			},
		},
	],
	rarity: "None",
}

export default card
