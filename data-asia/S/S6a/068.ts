import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ファッションモール",
		'zh-tw': "時尚廣場"
	},

	illustrator: "Oswaldo KATO",
	category: "Trainer",

	effect: {
		ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の場のポケモンについている「ポケモンのどうぐ」を1枚選び、手札にもどしてよい。",
		'zh-tw': "雙方玩家在每個自己的回合時，可使用1次，可選擇1張自己的場上寶可夢身上附加的「寶可夢道具」，放回手牌。"
	},

	trainerType: "Stadium",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570530 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card