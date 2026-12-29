import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "げんきのかたまり" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからポケモンを1枚選び、相手に見せてから、山札の上にもどす。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564544,
				tcgplayer: 603132,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564544 },
		},
	],
	rarity: "Uncommon",
}

export default card
