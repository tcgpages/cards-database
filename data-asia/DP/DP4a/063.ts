import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ふしぎなアメ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の「進化していないポケモン」を1匹選び、そのポケモンから進化する「1進化カード」、またはその上の「2進化カード」を、自分の手札から1枚選ぶ。その後、選んだ「進化カード」をそのポケモンの上にのせ、進化させる。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698723,
				tcgplayer: 606785,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698723,
				tcgplayer: 606785,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
