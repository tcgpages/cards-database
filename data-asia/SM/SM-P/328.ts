import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "おとりよせパッド" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分の山札にあるグッズを1枚、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598405,
				cardmarket: 470974,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
