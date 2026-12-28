import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "列陣兵"
	},

	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: {
		'zh-tw': "６隻為一體的寶可夢。慣於團隊行動，會一邊變換陣形一邊戰鬥。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "攻入"
		},

		damage: 30,
		cost: ["Fighting"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "タイレーツ" },
	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "６匹で １匹の ポケモン。 隊列を 組み替えながら チームワークで 戦うのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "せめこむ" },
			damage: 30,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564214 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [870],
}

export const localized = { ja }
export default card