import { Card } from "../../../interfaces"
import Set from "../XYD"

const card: Card = {
	set: Set,
	name: { ja: "ダイゴ" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からサポートと基本エネルギーをそれぞれ1枚ずつ選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563714,
				tcgplayer: 605183,
			},
		},
	],
	rarity: "None",
}

export default card
