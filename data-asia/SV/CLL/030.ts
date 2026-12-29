import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "マサキ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744621,
				tcgplayer: 591938,
			},
		},
	],
	rarity: "None",
}

export default card
