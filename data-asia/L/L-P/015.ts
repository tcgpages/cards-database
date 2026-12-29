import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "基本超エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "reverse",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 638224,
				cardmarket: 566080,
			},
		},
	],
	rarity: "Promo",
}

export default card
