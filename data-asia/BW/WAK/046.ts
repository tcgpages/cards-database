import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "オーキド博士の出むかえ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567959 },
		},
	],
	rarity: "None",
}

export default card
