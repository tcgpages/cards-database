import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ナリヤ・オーキド" },
	illustrator: "Masakazu Fukuda",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。おたがいのバトルポケモンが同じタイプなら、さらに2枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598321,
				cardmarket: 469704,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
