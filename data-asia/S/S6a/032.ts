import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "シビシラス",
		'zh-tw': "麻麻小魚"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: {
		ja: "弱い 電気しか だせないので たくさんの シビシラスで 集まり 強力な 電気を 放つ。",
		'zh-tw': "由於只能放出微弱的電，所以會由許多麻麻小魚聚集起來，放出強大的電流。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "でんじは",
			'zh-tw': "電磁波"
		},

		effect: {
			ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。",
			'zh-tw': "擲1次硬幣若為正面，則將對手的戰鬥寶可夢【麻痺】。"
		},

		cost: ["Lightning"]
	}, {
		name: {
			ja: "たいあたり",
			'zh-tw': "撞擊"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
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
			thirdParty: { tcgplayer: 570495 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [602]
}

export default card