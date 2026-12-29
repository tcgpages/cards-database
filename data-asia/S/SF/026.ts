import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "トレーニングコート" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分のトラッシュから基本エネルギーを1枚選び、相手に見せて、手札に加えてよい。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 534052,
				tcgplayer: 596155,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
