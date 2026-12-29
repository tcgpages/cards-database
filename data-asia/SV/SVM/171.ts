import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ヒョウタ" },
	illustrator: "Ryuta Fuse",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。自分のトラッシュから基本エネルギーを1枚選び、相手に見せて、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801414,
				tcgplayer: 630325,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
