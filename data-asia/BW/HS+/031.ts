import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "スーパーポケモン回収" },
	illustrator: "Daisuke Iwamoto",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分のポケモン1匹と、ついているすべてのカードを、手札にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569892 },
		},
	],
	rarity: "None",
}

export default card
