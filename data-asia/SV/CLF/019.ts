import { Card } from "../../../interfaces"
import Set from "../CLF"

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
				cardmarket: 743183,
				tcgplayer: 591961,
			},
		},
	],
	rarity: "None",
}

export default card
