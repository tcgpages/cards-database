import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "カリン" },
	illustrator: "You Iribi",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分のトラッシュにあるポケモンをすべて山札にもどす。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602160,
				cardmarket: 553993,
			},
		},
	],
	rarity: "Promo",
}

export default card
