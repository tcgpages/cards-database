import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "トロピウス",
		'zh-tw': "熱帶龍"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "はっぱをつける",
			'zh-tw': "戴葉子"
		},

		effect: {
			ja: "自分のトラッシュから草エネルギーを2枚まで選び、ベンチポケモンに好きなようにつける。",
			'zh-tw': "從自己的棄牌區選擇最多2張【草】能量卡，以任意方式附於備戰寶可夢身上。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "かぜおこし",
			'zh-tw': "起風"
		},

		damage: 30,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "首の フサが 美味しくて 人気。 暖かい 土地には トロピウスを 育てる 牧場が たくさん。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587722,
				tcgplayer: 595537,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [357]
}

export default card