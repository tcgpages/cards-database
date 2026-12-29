import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "サナ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、山札を5枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562801,
				tcgplayer: 605619,
			},
		},
	],
	rarity: "None",
}

export default card
