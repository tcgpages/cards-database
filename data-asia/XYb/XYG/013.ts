import { Card } from "../../../interfaces"
import Set from "../XYG"

const card: Card = {
	set: Set,
	name: { ja: "パワーメモリ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている「ジガルデEX」は、このカードに書かれているワザを使える。［ワザを使うためのエネルギーは必要。］" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562935,
				tcgplayer: 605398,
			},
		},
	],
	rarity: "None",
}

export default card
