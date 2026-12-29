import { Card } from "../../../interfaces"
import Set from "../M-P"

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
			thirdParty: { tcgplayer: 733513 },
		},
	],
	regulationMark: "J",
	rarity: "Promo",
}

export default card
