import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "基本炎エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598250,
				cardmarket: 469389,
			},
		},
	],
	rarity: "Promo",
}

export default card
