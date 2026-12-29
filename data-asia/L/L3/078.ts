import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ふたごちゃん" },
	illustrator: "Kanako Eo",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "このカードは、自分のサイドの残り枚数が、相手のサイドの残り枚数より多いときにしか使えない。\n自分の山札の好きなカードを2枚、手札に加える。そして山札を切る。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668863,
				tcgplayer: 608454,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668863 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668863 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668863 },
		},
	],
	rarity: "Uncommon",
}

export default card
