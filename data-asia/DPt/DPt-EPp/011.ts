import { Card } from "../../../interfaces"
import Set from "../DPt-EPp"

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
			thirdParty: { cardmarket: 678482 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678482 },
		},
	],
	rarity: "None",
}

export default card
