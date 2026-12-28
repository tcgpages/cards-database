import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "超古代のワザマシン氷" },
	illustrator: "Mitsuhiro Arita",
	category: "Trainer",
	trainerType: "Technical Machine",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 612541 },
		},
		{
			type: "normal",
			subtype: "unlimited",
		},
	],
	rarity: "Uncommon",
}

export default card
