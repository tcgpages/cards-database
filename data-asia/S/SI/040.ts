import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ワタシラガ",
		'zh-tw': "白蓬蓬"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "おひさまウインド",
			'zh-tw': "太陽之風"
		},

		effect: {
			ja: "このポケモンのHPを「20」回復する。",
			'zh-tw': "將這隻寶可夢恢復「20」HP。"
		},

		damage: 50,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "頭の 綿毛で つくった 糸は 光沢があり とても 美しい。 ガラル地方の 名産品。" },
	evolveFrom: { ja: "ヒメンカ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587750,
				tcgplayer: 595566,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [830]
}

export default card