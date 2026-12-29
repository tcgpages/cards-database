import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ビーチコート" },
	illustrator: "Oswaldo KATO",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのたねポケモン全員のにげるためのエネルギーは、それぞれ1個ぶん少なくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752366,
				tcgplayer: 588794,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
