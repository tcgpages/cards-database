import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "デルビル",
		'zh-tw': "戴魯比"
	},

	illustrator: "Kurata So",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: {
		ja: "様々な 鳴き声を 使い分け 仲間と コミュニケーションしながら 狩りを おこなう 賢さを持つ。",
		'zh-tw': "擁有在狩獵的時候能使用各式各樣的叫聲 來與夥伴溝通的智慧。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "かみつく",
			'zh-tw': "咬住"
		},

		damage: 10,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "やみのキバ",
			'zh-tw': "暗之牙"
		},

		damage: 70,
		cost: ["Darkness", "Darkness", "Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721125,
				tcgplayer: 588892,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [228]
}

export default card