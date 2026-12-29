import { Card } from "../../../interfaces"
import Set from "../SNPo"

const card: Card = {
	set: Set,
	name: { ja: "リザーブチケット" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分の山札から好きなカードを1枚選ぶ。残りの山札を切り、選んだカードを山札の上にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563260,
				tcgplayer: 606544,
			},
		},
	],
	rarity: "None",
}

export default card
