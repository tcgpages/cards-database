import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ブイゼル",
		'zh-tw': "泳圈鼬"
	},

	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "みずかけ",
			'zh-tw': "潑水"
		},

		damage: 20,
		cost: ["Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "首の 浮き袋を ふくらませ 水面から 顔を だして 辺りの 様子を うかがっている。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587811,
				tcgplayer: 595638,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595639 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [418]
}

export default card