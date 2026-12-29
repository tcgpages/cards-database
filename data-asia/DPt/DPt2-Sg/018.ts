import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "SPエネルギー" },
	illustrator: "Kent Kanetsuna",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 608791 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
	],
	rarity: "None",
}

export default card
