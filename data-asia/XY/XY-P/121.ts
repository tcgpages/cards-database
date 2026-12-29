import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ダイゴ" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からサポートと基本エネルギーをそれぞれ1枚ずつ選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602026,
				cardmarket: 553324,
			},
		},
	],
	rarity: "Promo",
}

export default card
