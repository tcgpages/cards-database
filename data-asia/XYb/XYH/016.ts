import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "フェアリードロップ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "妖エネルギーがついている自分のポケモンを1匹選び、HPを「50」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562901,
				tcgplayer: 605434,
			},
		},
	],
	rarity: "None",
}

export default card
