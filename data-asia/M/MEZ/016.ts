import { Card } from "../../../interfaces"
import Set from "../MEZ"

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
			thirdParty: { tcgplayer: 709283 },
		},
	],
	regulationMark: "J",
	rarity: "None",
}

export default card
