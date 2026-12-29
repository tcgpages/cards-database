import { Card } from "../../../interfaces"
import Set from "../EP08"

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
			thirdParty: { cardmarket: 690720 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690720 },
		},
	],
	rarity: "None",
}

export default card
