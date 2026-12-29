import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "ネモ" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723897,
				tcgplayer: 593352,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
