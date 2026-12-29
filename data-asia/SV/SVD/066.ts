import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "リククラゲ",
		'zh-tw': "陸地水母"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: {
		ja: "森の奥に 集団で 暮らす コロニーを 作る。 よそ者が 近寄ることを ひどく 嫌う。",
		'zh-tw': "會在森林深處建造集體生活用的聚落。 極為厭惡有外來者靠近。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "たたく",
			'zh-tw': "敲擊"
		},

		damage: 40,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ダブルウィップ",
			'zh-tw': "雙重鞭打"
		},

		effect: {
			ja: "コインを2回投げ、オモテの数×100ダメージ。",
			'zh-tw': "擲2次硬幣，造成正面出現的次數×100點傷害。"
		},

		damage: "100×",
		cost: ["Fighting", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "ノノクラゲ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721118,
				tcgplayer: 588908,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [949]
}

export default card