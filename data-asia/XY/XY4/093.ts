import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "AZ" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のポケモンを1匹選び、手札にもどす。（ポケモン以外のカードは、すべてトラッシュする。）" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564051,
				tcgplayer: 603547,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564051 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
