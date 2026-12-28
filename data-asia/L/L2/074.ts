import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "フラワーショップのお姉さん" },
	illustrator: "Kanako Eo",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分のトラッシュのポケモンを3枚と基本エネルギーを3枚、相手に見せてから、山札にもどす。そして山札を切る。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669076 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669076 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669076 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669076 },
		},
	],
	rarity: "Uncommon",
}

export default card
