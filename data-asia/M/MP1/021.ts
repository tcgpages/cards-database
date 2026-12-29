import { Card } from "../../../interfaces"
import Set from "../MP1"

const card: Card = {
	set: Set,
	name: { ja: "ガイ" },
	illustrator: "Teeziro",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 677312 },
		},
	],
	regulationMark: "J",
	rarity: "None",
}

export default card
