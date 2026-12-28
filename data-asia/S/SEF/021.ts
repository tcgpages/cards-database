import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "ヤロー" },
	illustrator: "take",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札を2枚までトラッシュし、その枚数×2枚、自分の山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523715,
				tcgplayer: 594301,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
