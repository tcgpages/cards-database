import { Card } from "../../../interfaces"
import Set from "../SVLN"

const card: Card = {
	set: Set,
	name: { ja: "基本水エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 785498 },
		},
	],
	rarity: "None",
}

export default card
