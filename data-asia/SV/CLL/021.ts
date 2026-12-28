import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "パソコン通信" },
	illustrator: "Keiji Kinebuchi",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744612,
				tcgplayer: 591929,
			},
		},
	],
	rarity: "None",
}

export default card
