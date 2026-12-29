import { Card } from "../../../interfaces"
import Set from "../BKZ"

const card: Card = {
	set: Set,
	name: { ja: "チェレン" },
	illustrator: "Kanako Eo",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604699,
				cardmarket: 569379,
			},
		},
	],
	rarity: "None",
}

export default card
