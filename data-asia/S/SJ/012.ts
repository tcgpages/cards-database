import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "ルカリオ",
		'zh-tw': "路卡利歐"
	},

	illustrator: "kodama",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: {
		ja: "大岩も 粉々に 砕く 波動と 呼ばれる 力を 操って 獲物を 狩る。",
		'zh-tw': "操作一種被稱為波導的力量來進行狩獵。這種力量就連 巨大的岩石也能擊得粉碎。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "スパイクドロー",
			'zh-tw': "扣殺抽出"
		},

		effect: {
			ja: "自分の山札を1枚引く。",
			'zh-tw': "從自己的牌庫抽出1張卡。"
		},

		damage: 40,
		cost: ["Metal"]
	}, {
		name: {
			ja: "ナックルインパクト",
			'zh-tw': "關節衝擊"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 160,
		cost: ["Metal", "Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "D",
	evolveFrom: { ja: "リオル" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583227,
				tcgplayer: 594211,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [448]
}

export default card