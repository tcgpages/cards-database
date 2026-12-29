import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ダストダス",
		'zh-tw': "灰塵山"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "どくガス",
			'zh-tw': "毒瓦斯"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】。"
		},

		damage: 30,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "ヘドロのうず",
			'zh-tw': "污泥旋渦"
		},

		damage: 130,
		cost: ["Darkness", "Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "右腕から 出す 毒液は 弱った 生物が 浴びれば 即死するほど 危険な シロモノ。" },
	evolveFrom: { ja: "ヤブクロン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587990,
				tcgplayer: 595859,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [569]
}

export default card