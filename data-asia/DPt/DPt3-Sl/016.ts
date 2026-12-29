import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "SPエネルギー" },
	illustrator: "Kent Kanetsuna",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676468,
				tcgplayer: 608746,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676468,
				tcgplayer: 608746,
			},
		},
	],
	rarity: "None",
}

export default card
