import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "Gブースター" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている「ゲノセクトEX」は、このカードに書かれているワザを使える。[ワザを使うためのエネルギーは必要。]" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567587,
				tcgplayer: 602727,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567587,
				tcgplayer: 602727,
			},
		},
	],
	rarity: "Rare",
}

export default card
