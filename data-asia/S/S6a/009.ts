import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒメンカ",
		'zh-tw': "幼棉棉"
	},

	illustrator: "Mizue",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: {
		ja: "そよ風で くるくる 回りながら 楽しそうに 歌う 愛らしさに 魅せられ 育てる 人が 多い。",
		'zh-tw': "會隨著微風一邊轉圈圈一邊愉快地唱歌。許多人因為喜歡這可愛的模樣而培育牠。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ちょっとすいとる",
			'zh-tw': "吸取一下"
		},

		effect: {
			ja: "このポケモンのHPを「10」回復する。",
			'zh-tw': "將這隻寶可夢恢復「10」HP。"
		},

		damage: 10,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570472 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [829]
}

export default card