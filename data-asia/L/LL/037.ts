import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "研究の記録" },
	illustrator: "Hideaki Hakozaki",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から4枚見て、その中のカードを好きなだけ選び、好きな順番で山札の下にもどす。その後、残りのカードを好きな順番で山札の上にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668971,
				tcgplayer: 608656,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
