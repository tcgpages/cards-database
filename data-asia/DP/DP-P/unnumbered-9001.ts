import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "基本草エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			stamp: ["gym-challenge"],
			thirdParty: { tcgplayer: 617319 },
		},
	],
	rarity: "Promo",
}

export default card
