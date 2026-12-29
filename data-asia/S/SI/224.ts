import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "フライゴン",
		'zh-tw': "沙漠蜻蜓"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],
	stage: "Stage2",

	attacks: [{
		name: {
			ja: "デザートピラー",
			'zh-tw': "沙漠支柱"
		},

		effect: {
			ja: "相手のバトルポケモンのにげるためのエネルギーの数×50ダメージ。",
			'zh-tw': "造成對手的戰鬥寶可夢【撤退】所需的能量的數量×50點傷害。"
		},

		damage: "50×",
		cost: ["Fighting"]
	}, {
		name: {
			ja: "ブラストウインド",
			'zh-tw': "爆破之風"
		},

		damage: 110,
		cost: ["Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	description: { ja: "自らが 巻き起こす 砂嵐の 中心に いるので 滅多に 人前に 現れない ポケモン。" },
	evolveFrom: { ja: "ビブラーバ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587934,
				tcgplayer: 595790,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [330]
}

export default card