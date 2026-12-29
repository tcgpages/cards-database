import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "マグマッグ",
		'zh-tw': "熔岩蟲"
	},

	illustrator: "otumami",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: {
		ja: "溶岩で できた 体を 持つ。 絶えず 動いていないと 体が 冷えて 固まってしまうのだ。",
		'zh-tw': "有著由熔岩構成的身體。如果不持續運動，身體就會因變冷而凝固。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひだね",
			'zh-tw': "火種"
		},

		damage: 10,
		cost: ["Fire"]
	}, {
		name: {
			ja: "ほのお",
			'zh-tw': "火焰"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570475 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [218]
}

export default card