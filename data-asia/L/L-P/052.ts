import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "焼けた塔" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分の番ごとにコインを1回投げてよい。オモテなら、自分のトラッシュの基本エネルギーを1枚、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608591,
				cardmarket: 566192,
			},
		},
	],
	rarity: "Promo",
}

export default card
