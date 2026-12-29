import { Card } from "../../../interfaces"
import Set from "../SVC"

const card: Card = {
	set: Set,

	name: {
		ja: "パモ",
		'zh-tw': "布撥"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: {
		ja: "頬の 電気袋は 未発達。 前脚の 肉球で 懸命に 擦ると ようやく 発電できる。",
		'zh-tw': "臉頰上的電囊尚未發達。必須拼命摩擦前腳的肉球，才終於能製造出電力。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "バチバチ",
			'zh-tw': "劈哩啪啦"
		},

		damage: 20,
		cost: ["Lightning"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 702907,
				tcgplayer: 588680,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [921]
}

export default card