import { Card } from "../../../interfaces"
import Set from "../SMG"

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
				cardmarket: 565020,
				tcgplayer: 599096,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
