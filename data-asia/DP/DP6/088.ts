import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "サイクロンエネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690647 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690647,
				tcgplayer: 608127,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
