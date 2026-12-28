import { Card } from "../../../interfaces"
import Set from "../Y30"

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
				cardmarket: 564406,
				tcgplayer: 605442,
			},
		},
	],
	rarity: "None",
}

export default card
