import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "サーナイトソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガサーナイトEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563819,
				tcgplayer: 603753,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563819 },
		},
	],
	rarity: "Uncommon",
}

export default card
