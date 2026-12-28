import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "げんきのかけら" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからたねポケモンを1枚選び、ベンチに出す。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569982,
				tcgplayer: 600877,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569982,
				tcgplayer: 600877,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
