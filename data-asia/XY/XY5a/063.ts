import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "じゃくてんほけん" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンの弱点は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563897,
				tcgplayer: 603720,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563897 },
		},
	],
	rarity: "Uncommon",
}

export default card
