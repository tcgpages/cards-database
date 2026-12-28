import { Card } from "../../../interfaces"
import Set from "../S1H"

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
			thirdParty: { tcgplayer: 568466 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
}

export default card
