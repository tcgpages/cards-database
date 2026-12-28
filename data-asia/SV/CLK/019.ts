import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "ハイパーボール" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744644,
				tcgplayer: 591893,
			},
		},
	],
	rarity: "None",
}

export default card
