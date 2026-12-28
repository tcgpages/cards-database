import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "プラスパワー" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、自分のポケモンにつけて使い、つけた番の終わりにトラッシュ。\nこのカードをつけているポケモンが使うワザの、バトルポケモンへのダメージは「+10」される。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669074,
				tcgplayer: 608866,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669074 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669074,
				tcgplayer: 608947,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669074 },
		},
	],
	rarity: "Uncommon",
}

export default card
