import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "チュリネ",
		'zh-tw': "百合根娃娃"
	},

	illustrator: "Mika Pikazo",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "タネばくだん",
			'zh-tw': "種子炸彈"
		},

		damage: 20,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "綺麗な 水と 土を 好む。 棲み処の 環境が 悪くなると 新たな土地へと 群れで 引っ越す。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587731,
				tcgplayer: 595546,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [548]
}

export default card