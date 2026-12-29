import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "ナイトシティ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの悪タイプのたねポケモン全員のにげるためのエネルギーは、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564693,
				tcgplayer: 596361,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
