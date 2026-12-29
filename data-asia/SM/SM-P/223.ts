import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アセロラ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "ダメカンがのっている自分のポケモン1匹と、ついているすべてのカードを、手札にもどす。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 598300,
				cardmarket: 469674,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
