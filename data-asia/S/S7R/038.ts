import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ネンドール",
		'zh-tw': "念力土偶"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: {
		ja: "古代人の 泥人形から 生まれたらしい。 念力を 使い 空中に 浮いて 移動する。",
		'zh-tw': "似乎是從古代人做的泥偶誕生而來的寶可夢。能靠念力飄浮在空中移動。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "こうそくスピン",
			'zh-tw': "高速旋轉"
		},

		effect: {
			ja: "このポケモンをベンチポケモンと入れ替える。その後、相手は相手自身のバトルポケモンをベンチポケモンと入れ替える。",
			'zh-tw': "將這隻寶可夢與備戰寶可夢互換。然後，對手將對手自己的戰鬥寶可夢與備戰寶可夢互換。"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "こだいのこくいん",
			'zh-tw': "古代刻印"
		},

		effect: {
			ja: "相手のバトルポケモンの残りHPが「60」になるように、ダメカンをのせる。",
			'zh-tw': "在對手的戰鬥寶可夢身上放置傷害指示物直到剩餘HP變為「60」為止。"
		},

		cost: ["Fighting", "Fighting"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "ヤジロン" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569450 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [344]
}

export default card