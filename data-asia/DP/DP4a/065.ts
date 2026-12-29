import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "おまもりこばん" },
	illustrator: "Daisuke Ito",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "自分の番の終わりに、このカードをつけているポケモンがバトル場にいるなら、自分の山札からカードを1枚引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698725,
				tcgplayer: 606745,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698725,
				tcgplayer: 606745,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
