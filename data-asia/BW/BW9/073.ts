import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ポケモン回収サイクロン" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の場のポケモンを1匹選び、そのポケモンと、ついているすべてのカードを、手札にもどす。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567585,
				tcgplayer: 602768,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567585,
				tcgplayer: 602768,
			},
		},
	],
	rarity: "Rare",
}

export default card
