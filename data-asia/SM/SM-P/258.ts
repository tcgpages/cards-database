import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "エネルギースピナー" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の山札にある基本エネルギーを1枚、相手に見せてから、手札に加える。そして山札を切る。後攻プレイヤーの最初の番に使ったなら、手札に加えられる基本エネルギーの枚数は3枚までになる。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598335,
				cardmarket: 469849,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
