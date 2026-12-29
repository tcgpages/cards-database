import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "基本水エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "reverse",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 638222,
				cardmarket: 566078,
			},
		},
	],
	rarity: "Promo",
}

export default card
