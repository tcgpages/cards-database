import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "フラベベ",
		'zh-tw': "花蓓蓓"
	},

	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],

	description: {
		ja: "頭の 冠は 花の 花粉を 集めて 作ったもの。 癒しの 効果が 秘められている。",
		'zh-tw': "頭上的冠是收集花粉製成的，蘊藏著治癒的效果。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "みつめる",
			'zh-tw': "目不轉睛"
		},

		effect: {
			ja: "相手のバトルポケモンをねむりにする。",
			'zh-tw': "將對手的戰鬥寶可夢【睡眠】。"
		},

		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570500 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [669]
}

export default card