import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "まもりのかけら" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが受ける、相手のワザのダメージは、「-20」される。\nこのカードは、このカードをつけた番の、次の相手の番の終わりにトラッシュ。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676482 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676482,
				tcgplayer: 608756,
			},
		},
	],
	rarity: "None",
}

export default card
