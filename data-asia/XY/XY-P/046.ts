import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "改造ハンマー" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のポケモンについている特殊エネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601951,
				cardmarket: 552929,
			},
		},
	],
	rarity: "Promo",
}

export default card
