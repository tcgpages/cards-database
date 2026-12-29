import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "基本雷エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761114 },
		},
	],
	rarity: "None",
}

export default card
