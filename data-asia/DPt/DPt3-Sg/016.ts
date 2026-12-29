import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "SPエネルギー" },
	illustrator: "Kent Kanetsuna",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676484 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676484 },
		},
	],
	rarity: "None",
}

export default card
