import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アセロラ" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "ダメカンがのっている自分のポケモン1匹と、ついているすべてのカードを、手札にもどす。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598472,
				cardmarket: 471609,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
