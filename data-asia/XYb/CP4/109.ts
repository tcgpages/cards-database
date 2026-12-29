import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "かるいし" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンのにげるために必要なエネルギーは、すべてなくなる。" },

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 562788 },
		},
	],
	rarity: "None",
}

export default card
