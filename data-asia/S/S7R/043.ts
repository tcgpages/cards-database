import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "タツベイ",
		'zh-tw': "寶貝龍"
	},

	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 70,
	types: ["Dragon"],

	description: {
		ja: "頭を 強く 打ちつける ことで 進化に 影響する 細胞を 刺激している という説も ある。",
		'zh-tw': "也有說法是，牠會藉由用力地撞擊頭部來刺激影響進化的細胞。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "かじる",
			'zh-tw': "咬"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ずつき",
			'zh-tw': "頭錘"
		},

		damage: 30,
		cost: ["Fire", "Water"]
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569455 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [371]
}

export default card