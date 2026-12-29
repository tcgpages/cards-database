import { Card } from "../../../interfaces"
import Set from "../SC2"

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
			thirdParty: { tcgplayer: 594281 },
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
