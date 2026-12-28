import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ブランシェ",
		'zh-tw': "布蘭雪"
	},

	illustrator: "Anesaki Dynamic",
	category: "Trainer",

	effect: {
		ja: "自分の山札を2枚引く。その後、コインを1回投げオモテなら、自分のトラッシュから水エネルギーを1枚選び、ベンチポケモンにつける。",
		'zh-tw': "從自己的牌庫抽出2張卡。然後，擲1次硬幣若為正面，則從自己的棄牌區選擇1張【水】能量卡，附於備戰寶可夢身上。"
	},

	trainerType: "Supporter",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576667 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card