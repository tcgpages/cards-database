import { Card } from "../../../interfaces"
import Set from "../CLK"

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
				cardmarket: 744655,
				tcgplayer: 591904,
			},
		},
	],
	rarity: "None",
}

export default card
