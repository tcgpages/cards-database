import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "バオップ",
		'zh-tw': "爆香猴"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ふいをつく",
			'zh-tw': "偷襲"
		},

		effect: {
			ja: "コインを1回投げウラなら、このワザは失敗。",
			'zh-tw': "擲1次硬幣若為反面，則這個招式失敗。"
		},

		damage: 30,
		cost: ["Fire"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "火山の 洞穴で 暮らす。 頭の ふさの 中が 燃えていて ３００度の 高温になる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587771,
				tcgplayer: 595592,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [513]
}

export default card