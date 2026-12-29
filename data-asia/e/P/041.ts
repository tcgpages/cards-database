import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ワープエネルギー" },
	illustrator: "Kai Ishikawa",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613741,
				cardmarket: 571231,
			},
		},
	],
	rarity: "Promo",
}

export default card
