import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "マリィ" },
	illustrator: "saino misaki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ自分の手札をすべてウラにして切り、山札の下にもどす。その後、自分は5枚、相手は4枚、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 597505,
				cardmarket: 690296,
			},
		},
	],
	regulationMark: "D",
	rarity: "Promo",
}

export default card
