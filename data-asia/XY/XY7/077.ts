import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "オカルトマニア" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "次の相手の番の終わりまで、おたがいの場・手札・トラッシュのカードに書かれている特性は、すべてなくなる。（新しく場に出したカードもふくむ。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563589,
				tcgplayer: 603933,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563589 },
		},
	],
	rarity: "Uncommon",
}

export default card
