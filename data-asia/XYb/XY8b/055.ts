import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "とつげきチョッキ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、特殊エネルギーがついている相手のポケモンから受けるワザのダメージは「-40」される。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563438,
				tcgplayer: 604062,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563438 },
		},
	],
	rarity: "Uncommon",
}

export default card
