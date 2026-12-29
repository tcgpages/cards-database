import { Card } from "../../../interfaces"
import Set from "../SVEL"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒートロトム",
		'zh-tw': "加熱洛托姆"
	},

	illustrator: "Scav",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: {
		ja: "オーブンレンジ 自体の 調子が 悪いと 中に 入っている ロトムも 元気が なくなるのだ。",
		'zh-tw': "如果烤箱微波爐本身運轉不良，鑽進裡面的洛托姆 也會變得無精打采。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ヒートタックル",
			'zh-tw': "熱力衝撞"
		},

		effect: {
			ja: "このポケモンにも40ダメージ。",
			'zh-tw': "這隻寶可夢也受到40點傷害。"
		},

		damage: 100,
		cost: ["Fire", "Fire"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734198,
				tcgplayer: 588980,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [479]
}

export default card