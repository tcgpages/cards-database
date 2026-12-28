import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー回収" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから基本エネルギーを2枚まで選び、相手に見せて、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801368,
				tcgplayer: 630279,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
