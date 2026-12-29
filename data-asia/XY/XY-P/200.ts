import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "シトロン" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から雷エネルギーを4枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602104,
				cardmarket: 553708,
			},
		},
	],
	rarity: "Promo",
}

export default card
