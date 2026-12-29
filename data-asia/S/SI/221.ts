import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "チャーレムV",
		'zh-tw': "恰雷姆V"
	},

	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 210,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "ヨガループ",
			'zh-tw': "瑜伽閉環"
		},

		effect: {
			ja: "相手のポケモン1匹に、ダメカンを2個のせる。このワザで相手のポケモンがきぜつしたなら、この番が終わったら、もう1回自分の番を始める。前の自分の番に、自分のポケモンが「ヨガループ」を使っていたなら、このワザは使えない。",
			'zh-tw': "在對手的1隻寶可夢身上放置2個傷害指示物。若對手的寶可夢因這個招式【氣絕】了，則這個回合結束後，再開始1次自己的回合。在上個自己的回合，若自己的寶可夢使用了「瑜伽閉環」，則無法使用這個招式。"
		},

		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "スマッシュアッパー",
			'zh-tw': "衝天粉碎"
		},

		effect: {
			ja: "このワザのダメージは抵抗力を計算しない。",
			'zh-tw': "這個招式的傷害不計算抵抗力。"
		},

		damage: 100,
		cost: ["Fighting", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587931,
				tcgplayer: 595787,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [308]
}

export default card