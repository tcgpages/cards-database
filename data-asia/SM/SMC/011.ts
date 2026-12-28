import { Card } from "../../../interfaces"
import Set from "../SMC"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーリサイクル" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュにある基本エネルギーを5枚、相手に見せてから、山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565111 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
