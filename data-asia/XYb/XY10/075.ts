import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "フーディンソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガフーディンEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563017,
				tcgplayer: 602959,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563017 },
		},
	],
	rarity: "Uncommon",
}

export default card
