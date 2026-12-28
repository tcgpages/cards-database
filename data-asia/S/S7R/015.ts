import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ウルガモスV",
		'zh-tw': "火神蛾V"
	},

	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: {
				ja: "さかまくほのお",
				'zh-tw': "翻騰火焰",
			},
			damage: "20+",
			cost: ["Fire"],
			effect: {
				ja: "自分のトラッシュにある基本エネルギーをすべて相手に見せ、その枚数×20ダメージ追加。その後、見せたエネルギーを山札にもどして切る。",
				'zh-tw': "在給對手看過自己的棄牌區的所有基本能量卡後，增加其張數×20點傷害。然後，將給對手看過的能量卡放回牌庫並重洗。",
			},
		},
		{
			name: {
				ja: "だいもんじ",
				'zh-tw': "大字爆炎",
			},
			damage: 160,
			cost: ["Fire", "Fire", "Colorless"],
			effect: {
				ja: "このポケモンについているエネルギーを1個選び、トラッシュする。",
				'zh-tw': "選擇1個這隻寶可夢身上附加的能量，將其丟棄。",
			},
		},
	],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569427 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare V",
	dexId: [637]
}

export default card