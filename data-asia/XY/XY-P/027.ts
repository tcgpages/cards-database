import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ハンドスコープ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手の手札を見る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601932,
				cardmarket: 552834,
			},
		},
	],
	rarity: "Promo",
}

export default card
