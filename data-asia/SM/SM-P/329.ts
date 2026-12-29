import { Card } from "../../../interfaces"
import Set from "../SM-P"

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
			thirdParty: {
				tcgplayer: 598406,
				cardmarket: 470979,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
