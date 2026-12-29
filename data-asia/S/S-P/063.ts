import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "基本雷エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 649809,
				cardmarket: 525045,
			},
		},
	],
	rarity: "Promo",
}

export default card
