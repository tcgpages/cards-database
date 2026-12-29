import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ヤドン",
		'zh-tw': "伽勒爾 呆呆獸"
	},

	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: {
		ja: "ガラル地方にだけ 生息する 植物の タネを 食べているため しっぽは スパイシーな 味わいだ。",
		'zh-tw': "牠以只生長在伽勒爾地區的植物的種子為食， 因此尾巴是辣味的。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぴりっ",
			'zh-tw': "麻"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ずつき",
			'zh-tw': "頭錘"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587874,
				tcgplayer: 595720,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595721 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [79]
}

export default card