import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ラティオスソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガラティオスEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563683,
				tcgplayer: 603845,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563683,
				tcgplayer: 603845,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
