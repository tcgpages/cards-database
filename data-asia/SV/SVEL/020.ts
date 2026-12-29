import { Card } from "../../../interfaces"
import Set from "../SVEL"

const card: Card = {
	set: Set,

	name: {
		ja: "マグマの滝壺",
		'zh-tw': "熔岩的瀑布深潭"
	},

	illustrator: "ORBITALLINK Inc.",
	category: "Trainer",

	effect: {
		ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分のトラッシュから炎エネルギーを1枚選び、自分のベンチの炎ポケモンにつけてよい。その場合、つけたポケモンにダメカンを2個のせる。",
		'zh-tw': "雙方玩家在每個自己的回合時，可使用1次，可從自己的棄牌區選擇1張【火】能量卡，附於自己的備戰區的【火】寶可夢身上。這個情況下，在附上那張卡的寶可夢身上放置2個傷害指示物。"
	},

	trainerType: "Stadium",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734217,
				tcgplayer: 588997,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card