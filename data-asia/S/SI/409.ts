import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "メロン",
		'zh-tw': "美蓉"
	},

	illustrator: "take",
	category: "Trainer",

	effect: {
		ja: "自分のトラッシュから水エネルギーを1枚選び、自分の「ポケモンV」につける。その後、自分の山札を3枚引く。",
		'zh-tw': "從自己的棄牌區選擇1張【水】能量卡，附於自己的「寶可夢【V】」身上。然後，從自己的牌庫抽出3張卡。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588119,
				tcgplayer: 596028,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card