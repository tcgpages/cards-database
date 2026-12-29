import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ドラゴンZ ドラゴンクロー" },
	illustrator: "aky CG Works",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このカードをつけている、ワザ「ドラゴンクロー」を持つポケモンは、このカードに書かれているGXワザを使える。［ワザを使うためのエネルギーは必要。］\n［対戦中、自分はGXワザを1回しか使えない。］",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598436,
				cardmarket: 471429,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
}

export default card
