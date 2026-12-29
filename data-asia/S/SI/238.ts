import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "タンドン",
		'zh-tw': "小炭仔"
	},

	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "とつげき",
			'zh-tw': "突擊"
		},

		effect: {
			ja: "このポケモンにも10ダメージ。",
			'zh-tw': "這隻寶可夢也受到10點傷害。"
		},

		damage: 30,
		cost: ["Fighting"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "岩だらけの 悪路を ものともせず 一輪車のように 走りまわる。 石炭を 燃やして 生きている。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587948,
				tcgplayer: 595805,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [837]
}

export default card