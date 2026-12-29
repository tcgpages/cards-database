import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ビクティニ",
		'zh-tw': "比克提尼"
	},

	illustrator: "Teeziro",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: {
		ja: "ビクティニが 無限に 生み出す エネルギーを 分け与えてもらうと 全身に パワーが あふれ出す。",
		'zh-tw': "如果分享到比克提尼產出的無限能量，全身就會充滿力量。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ビクトリーダイブ",
			'zh-tw': "勝利奇襲"
		},

		effect: {
			ja: "のぞむなら、自分の山札から好きなカードを2枚まで選び、手札に加える。そして山札を切る。",
			'zh-tw': "若希望，從自己的牌庫任意選擇最多2張卡加入手牌。並且重洗牌庫。"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569424 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [494]
}

export default card