import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "プラスパワー" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、自分のポケモンにつけて使い、つけた番の終わりにトラッシュする。\nこのカードをつけているポケモンの、バトルポケモンに与えるワザのダメージは、すべて「+10」される。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
}

export default card
