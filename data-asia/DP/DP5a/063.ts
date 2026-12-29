import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ワザマシン　TS-1" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Technical Machine",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698512,
				tcgplayer: 606933,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698512,
				tcgplayer: 606933,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
