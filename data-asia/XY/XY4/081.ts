import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ライボルトソウルリンク" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガライボルトEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564039,
				tcgplayer: 603608,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564039 },
		},
	],
	rarity: "Uncommon",
}

export default card
