import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "特殊悪エネルギー" },
	illustrator: "Kent Kanetsuna",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669102 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669102 },
		},
	],
	rarity: "None",
}

export default card
