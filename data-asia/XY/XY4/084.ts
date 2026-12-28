import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "AZ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のポケモンを1匹選び、手札にもどす。（ポケモン以外のカードは、すべてトラッシュする。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564042,
				tcgplayer: 603546,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564042,
				tcgplayer: 603546,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
