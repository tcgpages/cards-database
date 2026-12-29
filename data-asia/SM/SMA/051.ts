import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "学習装置" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "自分のバトルポケモンが、相手のワザのダメージを受けてきぜつするたび、そのポケモンについていた基本エネルギーを1枚、このカードをつけているポケモンにつけ替えてよい。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565203 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
