import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "エスケープボード" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、にげるためのエネルギーが1個ぶん少なくなり、ねむりまたはマヒでも、にげられる。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 598348,
				cardmarket: 469914,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
