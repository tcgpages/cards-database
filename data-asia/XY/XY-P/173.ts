import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "オカルトマニア" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "次の相手の番の終わりまで、おたがいの場・手札・トラッシュのカードに書かれている特性は、すべてなくなる。（新しく場に出したカードもふくむ。）" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602077,
				cardmarket: 553573,
			},
		},
	],
	rarity: "Promo",
}

export default card
