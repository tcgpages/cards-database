import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "スター団のしたっぱ",
		'zh-tw': "天星隊手下"
	},

	illustrator: "nagimiso",
	category: "Trainer",

	effect: {
		ja: "相手のバトルポケモンについているエネルギーを1個選び、相手の山札の上にもどす。",
		'zh-tw': "選擇1個對手的戰鬥寶可夢身上附加的能量，放回對手的牌庫上方。"
	},

	trainerType: "Supporter",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721189,
				tcgplayer: 588846,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card