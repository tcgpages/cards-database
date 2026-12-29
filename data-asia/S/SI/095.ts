import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ラグラージ",
		'zh-tw': "巨沼怪"
	},

	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 170,
	types: ["Water"],
	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "マディメーカー",
			'zh-tw': "沼泥製造者"
		},

		effect: {
			ja: "自分の番に1回使える。自分の手札から水または闘エネルギーを1枚選び、自分のポケモンにつける。",
			'zh-tw': "在自己的回合時，可使用1次。從自己的手牌選擇1張【水】或者【鬥】能量卡，附於自己的寶可夢身上。"
		}
	}],

	attacks: [{
		name: {
			ja: "じしん",
			'zh-tw': "地震"
		},

		effect: {
			ja: "自分のベンチポケモン全員にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "自己的所有備戰寶可夢也各受到20點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 180,
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "大型船を 引っ張って 泳ぐ パワーの 持ち主。太い 腕の 一振りで 相手を たたきのめす。" },
	evolveFrom: { ja: "ヌマクロー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587805,
				tcgplayer: 595631,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595632 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [260]
}

export default card