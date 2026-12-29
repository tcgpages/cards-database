import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ローラースケート" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564546,
				tcgplayer: 603134,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564546 },
		},
	],
	rarity: "Uncommon",
}

export default card
