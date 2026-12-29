import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "からておう" },
	illustrator: "Kanako Eo",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "このカードは、自分のサイドの残り枚数が、相手のサイドの残り枚数より多いときにしか使えない。\nこの番、自分のポケモンが使うワザの、相手のバトルポケモンへのダメージは「+40」される。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668862,
				tcgplayer: 608453,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668862 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668862 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668862 },
		},
	],
	rarity: "Uncommon",
}

export default card
