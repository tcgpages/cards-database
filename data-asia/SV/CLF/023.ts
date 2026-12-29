import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンいれかえ" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743187,
				tcgplayer: 591965,
			},
		},
	],
	rarity: "None",
}

export default card
