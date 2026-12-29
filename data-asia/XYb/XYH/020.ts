import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "サナ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、山札を5枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562911,
				tcgplayer: 605419,
			},
		},
	],
	rarity: "None",
}

export default card
