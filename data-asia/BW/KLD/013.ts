import { Card } from "../../../interfaces"
import Set from "../KLD"

const card: Card = {
	set: Set,
	name: { ja: "しんかのきせき" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているたねポケモンが受けるワザのダメージは「-20」される。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604838,
				cardmarket: 568952,
			},
		},
	],
	rarity: "None",
}

export default card
