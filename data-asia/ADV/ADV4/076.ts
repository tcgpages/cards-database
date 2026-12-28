import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団のワザマシン01" },
	illustrator: "Mitsuhiro Arita",
	category: "Trainer",
	trainerType: "Technical Machine",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784278,
				tcgplayer: 612890,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784278,
				tcgplayer: 612890,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
