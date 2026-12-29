import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "エリカ" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、のぞむなら、それぞれ山札を3枚まで引く。（カードを引くのは自分から。）" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598439,
				cardmarket: 471444,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
}

export default card
