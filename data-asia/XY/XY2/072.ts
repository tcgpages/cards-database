import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "いたずらスコップ" },
	illustrator: "PLANETA",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分または相手の山札を上から1枚見て、もとにもどす。のぞむなら、そのカードをトラッシュしてよい。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564375,
				tcgplayer: 603413,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564375 },
		},
	],
	rarity: "Uncommon",
}

export default card
