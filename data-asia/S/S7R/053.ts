import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ラッキー",
		'zh-tw': "吉利蛋"
	},

	illustrator: "miki kudo",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: {
		ja: "お腹の タマゴを 狙い 乱獲 されてきた 歴史から 生息数は とても 少ない。",
		'zh-tw': "由於曾有過以奪取牠腹部的蛋為目的而加以濫捕的歷史，所以牠的數量非常稀少。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ドレインビンタ",
			'zh-tw': "吸取巴掌"
		},

		effect: {
			ja: "このポケモンのHPを「30」回復する。",
			'zh-tw': "將這隻寶可夢恢復「30」HP。"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ひっぱたく",
			'zh-tw': "重摑"
		},

		damage: 70,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569465 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [113]
}

export default card