import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "スーパーボール" },
	illustrator: "Kent Kanetsuna",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札の「たねポケモン」を1枚、自分のベンチに出す。その後、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690641,
				tcgplayer: 608160,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690641,
				tcgplayer: 608160,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
