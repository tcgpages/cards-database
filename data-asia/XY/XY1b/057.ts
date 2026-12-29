import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "かたいおまもり" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、相手のポケモンから受けるワザのダメージは「-20」される。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564484,
				tcgplayer: 603169,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564484,
				tcgplayer: 603169,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
