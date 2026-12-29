import { Card } from "../../../interfaces"
import Set from "../DPs-Sd"

const card: Card = {
	set: Set,
	name: { ja: "帯電鉱脈" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ、自分の番ごとにコインを1回投げてよい。オモテなら、自分のトラッシュの雷エネルギーまたは鋼エネルギーを1枚、相手プレイヤーに見せてから、手札に加える。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690545,
				tcgplayer: 609082,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690545,
				tcgplayer: 609082,
			},
		},
	],
	rarity: "None",
}

export default card
