import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "シードラ",
		'zh-tw': "海刺龍"
	},

	illustrator: "0313",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "みずでっぽう",
			'zh-tw': "水槍"
		},

		damage: 40,
		cost: ["Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "羽と 尻尾を 素早く 動かし 前を 向いたまま 後ろへ 泳ぐこともできる ポケモン。" },
	evolveFrom: { ja: "タッツー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587793,
				tcgplayer: 595617,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [117]
}

export default card