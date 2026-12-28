import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "メルタン",
		'zh-tw': "美錄坦"
	},

	illustrator: "Nobuhiro Imagawa",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: {
		ja: "群れになって 生活するが 時が くると １匹の 強い メルタンが 仲間たちを 取りこみ 進化する。",
		'zh-tw': "美錄坦們雖然聚在一起生活，但當時機到來，會由最強的那１隻 吸收其他的夥伴來進化。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "とかす",
			'zh-tw': "溶解"
		},

		damage: 20,
		cost: ["Metal"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721142,
				tcgplayer: 588893,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [808]
}

export default card