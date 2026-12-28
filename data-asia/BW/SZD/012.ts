import { Card } from "../../../interfaces"
import Set from "../SZD"

const card: Card = {
	set: Set,
	name: { ja: "レスキュースカーフ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、ワザのダメージを受けてきぜつしたとき、トラッシュせずに手札にもどす。[ポケモン以外のカードは、すべてトラッシュする。]" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568987 },
		},
	],
	rarity: "None",
}

export default card
