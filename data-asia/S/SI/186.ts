import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴビット",
		'zh-tw': "泥偶小人"
	},

	illustrator: "0313",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "はたく",
			'zh-tw': "拍擊"
		},

		damage: 10,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "パンチ",
			'zh-tw': "出拳"
		},

		damage: 30,
		cost: ["Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "粘土から つくられた ポケモン。 何千年も 前の 主の 命令を 今も 守っている。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587896,
				tcgplayer: 595746,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [622]
}

export default card