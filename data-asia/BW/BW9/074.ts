import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "Gスコープ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている「ゲノセクトEX」は、このカードに書かれているワザを使える。[ワザを使うためのエネルギーは必要。]" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567586,
				tcgplayer: 602728,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 567586 },
		},
	],
	rarity: "Rare",
}

export default card
