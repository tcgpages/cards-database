import { Card } from "../../../interfaces"
import Set from "../EP08"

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
			thirdParty: {
				cardmarket: 690721,
				tcgplayer: 609363,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690721,
				tcgplayer: 609363,
			},
		},
	],
	rarity: "None",
}

export default card
