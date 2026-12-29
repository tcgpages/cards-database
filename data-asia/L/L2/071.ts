import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ふしぎなアメ" },
	illustrator: "Shizurow",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分のポケモン1匹から進化するポケモン、またはその上のポケモンを、手札から1枚選び、そのポケモンにのせて進化させる。［ポケモンを選んだ場合、ポケモンをとばして進化させる。］",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669073,
				tcgplayer: 608865,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669073 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669073 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669073 },
		},
	],
	rarity: "Uncommon",
}

export default card
