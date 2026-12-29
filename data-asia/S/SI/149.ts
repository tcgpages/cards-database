import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カプ・コケコV",
		'zh-tw': "卡璞・鳴鳴V"
	},

	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 210,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "エレキボール",
			'zh-tw': "電球"
		},

		damage: 40,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "スパイラルサンダー",
			'zh-tw': "螺旋雷電"
		},

		effect: {
			ja: "相手の場のポケモンについているエネルギーの数×40ダメージ追加。",
			'zh-tw': "增加對手的場上寶可夢身上附加的能量的數量×40點傷害。"
		},

		damage: "20+",
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587859,
				tcgplayer: 595702,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [785]
}

export default card