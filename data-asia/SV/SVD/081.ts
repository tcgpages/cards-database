import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "エアームド",
		'zh-tw': "盔甲鳥"
	},

	illustrator: "Takeshi Nakamura",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: {
		ja: "抜け落ちた 羽根から 剣が 作られることから 紋章の 図案として 人気が 高い。",
		'zh-tw': "由於牠脫落下來的羽毛能夠製成劍，因此作為 家徽的圖案也很有人氣。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "つつく",
			'zh-tw': "啄"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "スチールスラッシュ",
			'zh-tw': "鋼鐵揮砍"
		},

		effect: {
			ja: "次の自分の番、このポケモンは「スチールスラッシュ」が使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用「鋼鐵揮砍」。"
		},

		damage: 120,
		cost: ["Metal", "Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721139,
				tcgplayer: 588933,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [227]
}

export default card