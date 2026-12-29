import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ワープエネルギー" },
	illustrator: "Shin-ichi Yoshikawa",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765775 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765775 },
		},
	],
	rarity: "Uncommon",
}

export default card
