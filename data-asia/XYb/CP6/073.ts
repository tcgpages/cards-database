import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "きずぐすり" },
	illustrator: "Keiji Kinebuchi",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンを1匹選び、HPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562529,
				tcgplayer: 606152,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
