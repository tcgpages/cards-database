import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ワザマシン　TS-2" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Technical Machine",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698434,
				tcgplayer: 607007,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698434,
				tcgplayer: 607007,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
