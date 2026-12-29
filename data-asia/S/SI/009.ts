import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キノガッサ",
		'zh-tw': "斗笠菇"
	},

	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ずつき",
			'zh-tw': "頭錘"
		},

		damage: 30,
		cost: ["Grass"]
	}, {
		name: {
			ja: "インパクトブロー",
			'zh-tw': "衝擊打擊"
		},

		effect: {
			ja: "次の自分の番、このポケモンは「インパクトブロー」が使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用「衝擊打擊」。"
		},

		damage: 150,
		cost: ["Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "毒の 胞子を ばらまき 吸いこんで 苦しむ 相手に 強烈な パンチを くらわせる。" },
	evolveFrom: { ja: "キノココ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587719,
				tcgplayer: 595534,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [286]
}

export default card