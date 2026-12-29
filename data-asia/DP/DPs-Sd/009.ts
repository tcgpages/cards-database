import { Card } from "../../../interfaces"
import Set from "../DPs-Sd"

const card: Card = {
	set: Set,
	name: { ja: "スーパーポケモン回収" },
	illustrator: "Shizurow",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分のポケモン1匹と、そのポケモンについているすべてのカードを、自分の手札にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690540 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690540,
				tcgplayer: 609077,
			},
		},
	],
	rarity: "None",
}

export default card
