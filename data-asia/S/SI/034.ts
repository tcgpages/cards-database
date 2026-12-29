import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カプ・ブルル",
		'zh-tw': "卡璞・哞哞"
	},

	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: {
		ja: "守り神と 呼ばれるが 敵と 見なした 者は 徹底的に 叩き潰す 激しさを 持っている。",
		'zh-tw': "雖被稱呼為守護神，但有著會將自己視為敵人的對手 徹底擊潰的狂暴個性。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "つきとばす",
			'zh-tw': "推倒"
		},

		effect: {
			ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］",
			'zh-tw': "將對手的戰鬥寶可夢與備戰寶可夢互換。[由對手選擇放置於戰鬥場的寶可夢。]"
		},

		damage: 20,
		cost: ["Grass"]
	}, {
		name: {
			ja: "しぜんのさばき",
			'zh-tw': "大自然的裁決"
		},

		effect: {
			ja: "のぞむなら、このポケモンについているエネルギーを、すべてトラッシュする。その場合、80ダメージ追加。",
			'zh-tw': "若希望，將這隻寶可夢身上附加的能量全部丟棄。這個情況下，增加80點傷害。"
		},

		damage: "80+",
		cost: ["Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587744,
				tcgplayer: 595560,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [787]
}

export default card