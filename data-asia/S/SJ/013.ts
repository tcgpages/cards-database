import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "メルタン",
		'zh-tw': "美錄坦"
	},

	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: {
		ja: "金属を 溶かして 食べてしまう。 液体金属を 循環させて 体内で エネルギーを つくる。",
		'zh-tw': "會溶解金屬然後吃掉。透過讓液體金屬在體內 循環來製造能量。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ずつき",
			'zh-tw': "頭錘"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ビーム",
			'zh-tw': "光束"
		},

		damage: 20,
		cost: ["Metal", "Colorless"]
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
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583228,
				tcgplayer: 594208,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [808]
}

export default card