import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "モンスターボール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743188,
				tcgplayer: 591966,
			},
		},
	],
	rarity: "None",
}

export default card
