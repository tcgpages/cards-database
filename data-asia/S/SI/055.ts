import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エンテイ",
		'zh-tw': "炎帝"
	},

	illustrator: "kodama",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ヒートダッシュ",
			'zh-tw': "高溫衝刺"
		},

		effect: {
			ja: "のぞむなら、自分の手札から炎エネルギーを1枚選び、このポケモンにつける。",
			'zh-tw': "若希望，從自己的手牌選擇1張【火】能量卡，附於這隻寶可夢身上。"
		},

		damage: 30,
		cost: ["Fire"]
	}, {
		name: {
			ja: "ほのおのキバ",
			'zh-tw': "火焰牙"
		},

		effect: {
			ja: "相手のバトルポケモンをやけどにする。",
			'zh-tw': "將對手的戰鬥寶可夢【灼傷】。"
		},

		damage: 90,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "エンテイが ほえると 世界の どこかの 火山が 噴火すると 言われている。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587765,
				tcgplayer: 595585,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [244]
}

export default card