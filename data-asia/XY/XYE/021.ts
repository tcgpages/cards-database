import { Card } from "../../../interfaces"
import Set from "../XYE"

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
			thirdParty: {
				cardmarket: 563474,
				tcgplayer: 605276,
			},
		},
	],
	rarity: "None",
}

export default card
