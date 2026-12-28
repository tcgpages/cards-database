import { Card } from "../../../interfaces"
import Set from "../SMN"

const card: Card = {
	set: Set,
	name: { ja: "ともだちてちょう" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュにあるサポートを2枚、相手に見せてから、山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564751 },
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
