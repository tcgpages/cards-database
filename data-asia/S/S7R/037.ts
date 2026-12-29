import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤジロン",
		'zh-tw': "天秤偶"
	},

	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: {
		ja: "古代 遺跡で 発見された。 回転 しながら 移動。 夜 眠る ときも 一本足だ。",
		'zh-tw': "在古代遺跡被發現。會一邊旋轉一邊移動。晚上睡覺的時候也是單腳站著。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひらてうち",
			'zh-tw': "掌擊"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569449 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [343]
}

export default card