import { Card } from "../../../interfaces"
import Set from "../SV-P"

const card: Card = {
	set: Set,
	name: { ja: "ネモ" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 587897 },
		},
	],
	regulationMark: "G",
	rarity: "Promo",
}

export default card
