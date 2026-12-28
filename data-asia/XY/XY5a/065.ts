import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ボスゴドラソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガボズゴドラEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563899,
				tcgplayer: 603649,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563899 },
		},
	],
	rarity: "Uncommon",
}

export default card
