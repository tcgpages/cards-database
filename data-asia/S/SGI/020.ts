import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "マリィ" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ自分の手札をすべてウラにして切り、山札の下にもどす。その後、自分は5枚、相手は4枚、山札を引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564277,
				tcgplayer: 593951,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
