import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "学習装置" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "自分のバトルポケモンが、相手のワザのダメージを受けてきぜつするたび、そのポケモンについていた基本エネルギーを1枚選び、このカードをつけているポケモンにつけ替えてよい。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563817,
				tcgplayer: 603746,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563817 },
		},
	],
	rarity: "Uncommon",
}

export default card
