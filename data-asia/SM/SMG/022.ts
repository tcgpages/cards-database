import { Card } from "../../../interfaces"
import Set from "../SMG"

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
			thirdParty: { cardmarket: 565032 },
		},
	],
	rarity: "None",
}

export default card
