import { Card } from "../../../interfaces"
import Set from "../SVOM"

const card: Card = {
	set: Set,
	name: { ja: "基本悪エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 812481 },
		},
	],
	rarity: "None",
}

export default card
