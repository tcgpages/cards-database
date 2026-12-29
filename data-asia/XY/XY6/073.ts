import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "エルレイドソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガエルレイドEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563682,
				tcgplayer: 603835,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563682,
				tcgplayer: 603835,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
