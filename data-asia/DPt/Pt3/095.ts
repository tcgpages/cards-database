import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "SPエネルギー" },
	illustrator: "Kent Kanetsuna",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677646,
				tcgplayer: 607463,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677646 },
		},
	],
	rarity: "Uncommon",
}

export default card
