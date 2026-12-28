import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "ふしぎなアメ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744647,
				tcgplayer: 591896,
			},
		},
	],
	rarity: "None",
}

export default card
