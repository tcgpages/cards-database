import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ジジーロン",
		'zh-tw': "老翁龍"
	},

	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 120,
	types: ["Dragon"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "どつく",
			'zh-tw': "推擊"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ぎゃくじょう",
			'zh-tw': "怒火沖天"
		},

		effect: {
			ja: "自分のベンチポケモンにダメカンがのっているなら、90ダメージ追加。",
			'zh-tw': "若自己的備戰寶可夢身上放置有傷害指示物，則增加90點傷害。"
		},

		damage: "70+",
		cost: ["Water", "Fighting"]
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "人懐っこく 心優しいが ひとたび 怒ると 強風を 巻き起こし すべてを なぎ倒す。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588034,
				tcgplayer: 595913,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [780]
}

export default card