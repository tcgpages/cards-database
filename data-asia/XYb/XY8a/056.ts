import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガミュウツーEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563374 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563374 },
		},
	],
	rarity: "Uncommon",
}

export default card
