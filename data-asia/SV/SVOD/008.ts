import { Card } from "../../../interfaces"
import Set from "../SVOD"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーリサイクル" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから基本エネルギーを5枚まで選び、相手に見せて、山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812467,
				tcgplayer: 619281,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
