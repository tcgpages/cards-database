import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "デンリュウソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガデンリュウEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563586,
				tcgplayer: 603903,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563586 },
		},
	],
	rarity: "Uncommon",
}

export default card
