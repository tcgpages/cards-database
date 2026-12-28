import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ロイヤルマスク" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札にある基本エネルギーを1枚、自分の草または炎または水タイプの2進化ポケモンにつける。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598162,
				cardmarket: 468799,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
