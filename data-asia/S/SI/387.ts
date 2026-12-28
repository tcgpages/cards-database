import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "アロマなおねえさん",
		'zh-tw': "香氛姐姐"
	},

	illustrator: "Megumi Mizutani",
	category: "Trainer",

	effect: {
		ja: "自分の山札を2枚引く。その後、自分のバトルポケモンの特殊状態をすべて回復する。",
		'zh-tw': "從自己的牌庫抽出2張卡。然後，將自己的戰鬥寶可夢的特殊狀態全部恢復。"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588097,
				tcgplayer: 595997,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card