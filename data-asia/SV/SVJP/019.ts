import { Card } from "../../../interfaces"
import Set from "../SVJP"

const card: Card = {
	set: Set,
	name: { ja: "ビーチコート" },
	illustrator: "Oswaldo KATO",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのたねポケモン全員のにげるためのエネルギーは、それぞれ1個ぶん少なくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770924,
				tcgplayer: 588604,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
