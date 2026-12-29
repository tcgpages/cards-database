import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "基本闘エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "reverse",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 638225,
				cardmarket: 566081,
			},
		},
	],
	rarity: "Promo",
}

export default card
