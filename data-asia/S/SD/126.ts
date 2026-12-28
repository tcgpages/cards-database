import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ターフスタジアム" },
	illustrator: "aky CG Works",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の山札から草タイプの進化ポケモンを1枚選び、相手に見せて、手札に加えてよい。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482324,
				tcgplayer: 595033,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
