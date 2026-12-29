import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ディフェンダー" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、自分のポケモンにつけて使い、次の相手の番の終わりにトラッシュ。\nこのカードをつけているポケモンが受けるワザのダメージは「-20」される。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669072,
				tcgplayer: 608864,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669072 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669072 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669072 },
		},
	],
	rarity: "Uncommon",
}

export default card
