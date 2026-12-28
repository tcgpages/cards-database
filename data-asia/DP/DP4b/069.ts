import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "コール・エネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698659 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698659 },
		},
	],
	rarity: "Uncommon",
}

export default card
