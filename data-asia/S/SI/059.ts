import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ビクティニV",
		'zh-tw': "比克提尼V"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 190,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "Vバレット",
			'zh-tw': "V子彈"
		},

		effect: {
			ja: "相手のバトルポケモンが「ポケモンV」なら、50ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢為「寶可夢【V】」，則增加50點傷害。"
		},

		damage: "10+",
		cost: ["Fire"]
	}, {
		name: {
			ja: "フレアシュート",
			'zh-tw': "閃焰射擊"
		},

		effect: {
			ja: "このポケモンについているエネルギーを、すべてトラッシュする。",
			'zh-tw': "將這隻寶可夢身上附加的能量全部丟棄。"
		},

		damage: 120,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587769,
				tcgplayer: 595590,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [494]
}

export default card