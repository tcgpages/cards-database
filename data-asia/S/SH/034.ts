import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "達克萊伊"
	},

	illustrator: "Uta",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: {
		'zh-tw': "有著引誘人們進入深層睡眠，並使其作夢的能力。會在新月之夜活動。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "暗黑利刃"
		},

		damage: 90,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ダークライ" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "人々を 深い 眠りに 誘い 夢を 見せる 能力を 持つ。 新月の 夜に 活動する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダークカッター" },
			damage: 90,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564218,
				tcgplayer: 596213,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [491],
}

export const localized = { ja }
export default card