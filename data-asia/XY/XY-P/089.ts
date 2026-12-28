import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "トロバ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601994,
				cardmarket: 553164,
			},
		},
	],
	rarity: "Promo",
}

export default card
