import { Card } from "../../../interfaces"
import Set from "../CLL"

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
				cardmarket: 744611,
				tcgplayer: 591928,
			},
		},
	],
	rarity: "None",
}

export default card
