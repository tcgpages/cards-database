import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "サイレントラボ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場・手札・トラッシュにあるたねポケモンの特性は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 597513,
				cardmarket: 696019,
			},
		},
	],
	rarity: "Promo",
}

export default card
