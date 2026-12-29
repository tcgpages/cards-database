import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "カヒリ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。その後、コインを1回投げオモテなら、この「カヒリ」はトラッシュせずに、手札にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598410,
				cardmarket: 470999,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
