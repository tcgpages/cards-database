import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ブーストエネルギー" },
	illustrator: "Kai Ishikawa",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613700,
				cardmarket: 571230,
			},
		},
	],
	rarity: "Promo",
}

export default card
