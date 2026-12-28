import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "基本草エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 598205,
				cardmarket: 469149,
			},
		},
	],
	rarity: "Promo",
}

export default card
