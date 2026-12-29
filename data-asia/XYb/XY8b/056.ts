import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガーソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガヘルガーEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563439,
				tcgplayer: 604085,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563439 },
		},
	],
	rarity: "Uncommon",
}

export default card
