import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー循環装置" },
	illustrator: "Zu-Ka",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784370,
				tcgplayer: 613009,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784370,
				tcgplayer: 613009,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
