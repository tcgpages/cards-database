import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "基本草エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "reverse",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 638221,
				cardmarket: 566076,
			},
		},
	],
	rarity: "Promo",
}

export default card
