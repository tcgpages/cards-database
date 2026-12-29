import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ロイヤルマスク" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札にある基本エネルギーを1枚、自分の草または炎または水タイプの2進化ポケモンにつける。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598161,
				cardmarket: 468794,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
