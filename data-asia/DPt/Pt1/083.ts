import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ギンガ団の発明G-105 ポケターン" },
	illustrator: "Makoto Imai",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のSPポケモン1匹と、そのポケモンについているすべてのカードを、自分の手札にもどす。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678683 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678683,
				tcgplayer: 607109,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
