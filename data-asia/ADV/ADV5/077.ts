import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "超古代のワザマシン鋼" },
	illustrator: "Mitsuhiro Arita",
	category: "Trainer",
	trainerType: "Technical Machine",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 612543 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { tcgplayer: 612543 },
		},
	],
	rarity: "Uncommon",
}

export default card
