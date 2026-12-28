import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "いいきずぐすり" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンを1匹選び、HPを「60」回復する。回復した場合、そのポケモンについているエネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564481,
				tcgplayer: 603195,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564481 },
		},
	],
	rarity: "Uncommon",
}

export default card
