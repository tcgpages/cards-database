import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "やまおとこ" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分または相手の山札を上から5枚見て、その中から好きなカードを1枚選ぶ。残りのカードを山札にもどして切り、選んだカードを山札の上にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598184,
				cardmarket: 468919,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
