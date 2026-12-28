import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "ルリナ" },
	illustrator: "take",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のトラッシュから水ポケモンと水エネルギーを合計4枚まで選び、相手に見せて、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523815,
				tcgplayer: 594258,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
