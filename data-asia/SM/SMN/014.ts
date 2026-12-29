import { Card } from "../../../interfaces"
import Set from "../SMN"

const card: Card = {
	set: Set,
	name: { ja: "エスケープボード" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、にげるためのエネルギーが1個ぶん少なくなり、ねむりまたはマヒでも、にげられる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564759 },
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
