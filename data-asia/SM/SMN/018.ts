import { Card } from "../../../interfaces"
import Set from "../SMN"

const card: Card = {
	set: Set,
	name: { ja: "アセロラ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "ダメカンがのっている自分のポケモン1匹と、ついているすべてのカードを、手札にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564763 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
