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
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563914,
				tcgplayer: 603721,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563914 },
		},
	],
	rarity: "Secret Rare",
}

export default card
