import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "みずの塔" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの「れんげき」のポケモン全員のにげるためのエネルギーは、それぞれ2個ぶん少なくなる。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564278,
				tcgplayer: 593952,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
