import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "アルクジラ",
		'zh-tw': "走鯨"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: {
		ja: "寒冷地で ５匹ほどの 群れを 作って 暮らす。 雪や 氷に 含まれる ミネラルが 大好き。",
		'zh-tw': "在寒冷地帶會組成約５隻規模的群體來生活。 喜歡雪或冰所含的礦物質。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "つらら",
			'zh-tw': "冰柱"
		},

		damage: 10,
		cost: ["Water"]
	}, {
		name: {
			ja: "するどいひれ",
			'zh-tw': "銳利鰭"
		},

		damage: 60,
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721044,
				tcgplayer: 588841,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [974]
}

export default card