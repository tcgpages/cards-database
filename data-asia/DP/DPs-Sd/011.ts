import { Card } from "../../../interfaces"
import Set from "../DPs-Sd"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンいれかえ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモン1匹を、自分のベンチポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690542 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690542 },
		},
	],
	rarity: "None",
}

export default card
