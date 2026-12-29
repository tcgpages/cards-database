import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ベンチシールド" },
	illustrator: "Wataru Kawahara",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、ベンチにいるかぎり、ワザのダメージを受けない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676242,
				tcgplayer: 607657,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676242 },
		},
	],
	rarity: "Uncommon",
}

export default card
