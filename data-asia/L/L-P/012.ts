import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "基本炎エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "reverse",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 638223,
				cardmarket: 566077,
			},
		},
	],
	rarity: "Promo",
}

export default card
