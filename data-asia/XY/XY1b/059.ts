import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ティエルノ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564486,
				tcgplayer: 603197,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564486,
				tcgplayer: 603197,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
