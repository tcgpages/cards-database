import { Card } from "../../../interfaces"
import Set from "../SVLN"

const card: Card = {
	set: Set,
	name: { ja: "基本雷エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 785499 },
		},
	],
	rarity: "None",
}

export default card
