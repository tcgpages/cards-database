import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ワルビアル",
		'zh-tw': "流氓鱷"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 170,
	types: ["Fighting"],

	description: {
		ja: "強力な あごで 噛みつくと そのまま 思い切り 体を ひねり 獲物を 切断する。",
		'zh-tw': "用強力的顎咬住後，狠狠地扭動身體， 將獵物切斷。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			ja: "ガブガブバイト",
			'zh-tw': "大口啃咬"
		},

		effect: {
			ja: "ウラが出るまでコインを投げ、オモテの数ぶん、相手のバトルポケモンについているエネルギーを選び、トラッシュする。",
			'zh-tw': "擲硬幣直到出現反面，選擇與正面出現的次數相同數量的對手的戰鬥寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 50,
		cost: ["Fighting"]
	}, {
		name: {
			ja: "じしん",
			'zh-tw': "地震"
		},

		effect: {
			ja: "自分のベンチポケモン全員にも、それぞれ30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "自己的所有備戰寶可夢也各受到30點傷害。 [在備戰區不計算弱點・抵抗力。]"
		},

		damage: 180,
		cost: ["Fighting", "Fighting"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "G",
	evolveFrom: { ja: "ワルビル" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721116,
				tcgplayer: 588837,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [553]
}

export default card