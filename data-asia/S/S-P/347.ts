import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "かるいし" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンのにげるために必要なエネルギーは、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 597512,
				cardmarket: 696018,
			},
		},
	],
	rarity: "Promo",
}

export default card
