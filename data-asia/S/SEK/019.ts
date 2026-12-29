import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "マリィ" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ自分の手札をすべてウラにして切り、山札の下にもどす。その後、自分は5枚、相手は4枚、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523810,
				tcgplayer: 594253,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
