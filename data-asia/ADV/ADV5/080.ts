import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "砂漠の遺跡" },
	illustrator: "Shin-ichi Yoshikawa",
	category: "Trainer",
	trainerType: "Stadium",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784097 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784097,
				tcgplayer: 612550,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
