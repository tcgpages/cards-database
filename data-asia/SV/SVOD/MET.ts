import { Card } from "../../../interfaces"
import Set from "../SVOD"

const card: Card = {
	set: Set,
	name: { ja: "基本鋼エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 812480 },
		},
	],
	rarity: "None",
}

export default card
