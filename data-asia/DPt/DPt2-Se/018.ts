import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "SPエネルギー" },
	illustrator: "Kent Kanetsuna",
	category: "Energy",
	energyType: "Special",

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
	],
	rarity: "None",
}

export default card
