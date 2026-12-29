import { Card } from "../../../interfaces"
import Set from "../SVOM"

const card: Card = {
	set: Set,
	name: { ja: "すごいつりざお" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからポケモンと基本エネルギーを合計3枚まで選び、相手に見せて、山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812491,
				tcgplayer: 619263,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
