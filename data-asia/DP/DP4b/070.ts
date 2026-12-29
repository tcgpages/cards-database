import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ヒーラー・エネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698660,
				tcgplayer: 606838,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698660,
				tcgplayer: 606838,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
