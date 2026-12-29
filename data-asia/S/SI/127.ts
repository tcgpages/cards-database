import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ピカチュウ",
		'zh-tw': "皮卡丘"
	},

	illustrator: "chibi",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "たいでん",
			'zh-tw': "帶電"
		},

		effect: {
			ja: "自分のトラッシュから雷エネルギーを1枚選び、このポケモンにつける。",
			'zh-tw': "從自己的棄牌區選擇1張【雷】能量卡，附於這隻寶可夢身上。"
		},

		cost: ["Lightning"]
	}, {
		name: {
			ja: "エレキボール",
			'zh-tw': "電球"
		},

		damage: 30,
		cost: ["Lightning", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "おたがいの しっぽを くっつけて 電気を 流しあうのが ピカチュウ 同士の 挨拶だ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587837,
				tcgplayer: 595672,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595673 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [25]
}

export default card