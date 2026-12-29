import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "シロナ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を6枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598412,
				cardmarket: 471009,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
