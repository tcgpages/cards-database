import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHK"

const card: Card = {
	set: localSets.ja,
	name: { ja: "すごいつりざお" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからポケモンと基本エネルギーを合計3枚まで選び、相手に見せて、山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752274,
				tcgplayer: 588718,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
