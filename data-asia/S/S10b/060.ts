import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ビッパ",
		'zh-tw': "大牙狸"
	},

	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: {
		ja: "いつも 大木や 石を かじって 丈夫な 前歯を 削っている。 水辺に 巣を 作り 暮らす。",
		'zh-tw': "總是啃大樹和石頭來打磨堅硬的門牙。在水邊築巢生活。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "とっしん",
			'zh-tw': "猛撞"
		},

		effect: {
			ja: "このポケモンにも10ダメージ。",
			'zh-tw': "這隻寶可夢也受到10點傷害。"
		},

		damage: 50,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576666 },
			languages: ["ja"],
		},
		{
			type: "holo",
			subtype: "peelable-ditto",
			thirdParty: { tcgplayer: 618166 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [399]
}

export default card