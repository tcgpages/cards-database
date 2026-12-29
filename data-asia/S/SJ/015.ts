import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "ジュラルドン",
		'zh-tw': "鋁鋼龍"
	},

	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: {
		ja: "磨きあげた 金属の ような 体は 軽いうえに 硬いが 錆びやすいのが 欠点なのだ。",
		'zh-tw': "身體猶如打磨過的金屬，雖然輕而堅硬，卻有著 容易生鏽的弱點。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "いかりのツメ",
			'zh-tw': "憤怒之爪"
		},

		effect: {
			ja: "このポケモンにのっているダメカンの数×10ダメージ追加。",
			'zh-tw': "增加這隻寶可夢身上所放置的傷害指示物的數量×10點傷害。"
		},

		damage: "20+",
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "パワーブラスト",
			'zh-tw': "力量爆破"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、トラッシュする。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 120,
		cost: ["Metal", "Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583231,
				tcgplayer: 594212,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [884]
}

export default card