import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ハギギシリ",
		'zh-tw': "磨牙彩皮魚"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "かみつく",
			'zh-tw': "咬住"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "なみのり",
			'zh-tw': "衝浪"
		},

		damage: 110,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "ヒドイデの ハリも 通さないほど 分厚い 皮膚。 丈夫な 歯で ボリボリと ハリを かじって 食う。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587824,
				tcgplayer: 595655,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595656 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [779]
}

export default card