import { Card } from "../../../interfaces"
import Set from "../SVLS"

const card: Card = {
	set: Set,
	name: { ja: "基本炎エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 785546 },
		},
	],
	rarity: "None",
}

export default card
