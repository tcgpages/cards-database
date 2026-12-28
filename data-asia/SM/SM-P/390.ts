import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ハプウ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を上から6枚見て、その中にあるカードを2枚、手札に加える。残りのカードはトラッシュする。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 647757,
				cardmarket: 471584,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
}

export default card
