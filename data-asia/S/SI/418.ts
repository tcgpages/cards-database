import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,
	name: { ja: "ジュン" },
	illustrator: "Yuu Nishida",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 588128,
				tcgplayer: 596038,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
