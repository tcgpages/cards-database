import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "たっぷりバケツ" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から水エネルギーを2枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 482154 },
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
