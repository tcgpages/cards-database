import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "特殊鋼エネルギー" },
	illustrator: "Kent Kanetsuna",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669121 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669121 },
		},
	],
	rarity: "None",
}

export default card
