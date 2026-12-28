import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "アルフの遺跡" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場のポケモン全員の抵抗力は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669079,
				tcgplayer: 608871,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669079 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669079 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669079 },
		},
	],
	rarity: "Uncommon",
}

export default card
