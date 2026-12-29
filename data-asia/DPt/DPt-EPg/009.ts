import { Card } from "../../../interfaces"
import Set from "../DPt-EPg"

const card: Card = {
	set: Set,
	name: { ja: "ふっかつそう" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分のポケモン1匹から、ダメージカウンターを6個とり、特殊状態をすべて回復させる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678506 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678506,
				tcgplayer: 609049,
			},
		},
	],
	rarity: "None",
}

export default card
