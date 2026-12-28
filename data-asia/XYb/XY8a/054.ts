import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "かるいし" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンのにげるために必要なエネルギーは、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563372,
				tcgplayer: 604006,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563372 },
		},
	],
	rarity: "Uncommon",
}

export default card
