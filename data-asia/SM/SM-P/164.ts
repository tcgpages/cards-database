import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ウルトラボール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "ウラになっている自分のサイドのオモテをすべて見る。その中にある「ウルトラビースト」を1枚、相手に見せてから、この「ウルトラボール」と入れ替えて、手札に加えてよい。見たサイドや入れ替えたカードはすべてウラにして切り、サイドとして置く。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598241,
				cardmarket: 469344,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
