import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "基本悪エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 598211,
				cardmarket: 469179,
			},
		},
	],
	rarity: "Promo",
}

export default card
