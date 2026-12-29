import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "しんかのきせき" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているたねポケモンが受けるワザのダメージは「-20」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604798,
				cardmarket: 568248,
			},
		},
	],
	rarity: "None",
}

export default card
