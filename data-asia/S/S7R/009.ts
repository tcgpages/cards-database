import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "カジッチュ",
		'zh-tw': "啃果蟲"
	},

	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: {
		ja: "生まれると りんごに 潜りこむ。 中身を 食べながら 成長し りんごの 味が 進化を 決める。",
		'zh-tw': "一出生就躲進了蘋果中，一邊吃果肉一邊成長。進化方向依蘋果的味道而定。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ころがる",
			'zh-tw': "滾動"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569421 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [840]
}

export default card