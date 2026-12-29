import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "バクガメス",
		'zh-tw': "爆焰龜獸"
	},

	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "トラップシェル",
			'zh-tw': "陷阱甲殼"
		},

		effect: {
			ja: "次の相手の番、このポケモンがワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを8個のせる。",
			'zh-tw': "在下個對手的回合，當這隻寶可夢受到招式的傷害時，在使用招式的寶可夢身上放置8個傷害指示物。"
		},

		damage: 30,
		cost: ["Fire", "Fighting"]
	}, {
		name: {
			ja: "ヒートスタンプ",
			'zh-tw': "高溫重壓"
		},

		damage: 80,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "火山で 暮らし 食べた 硫黄が 甲羅の 爆薬の もとになる。 フンも 爆発する 危険物。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588033,
				tcgplayer: 595912,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [776]
}

export default card