import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "燒火蚣"
	},

	illustrator: "miki kudo",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: {
		'zh-tw': "會用滾燙的身體勒緊獵物，等到烤得恰到好處之時，就把牠們大口大口地吃掉。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "咬"
		},

		damage: 10,
		cost: ["Fire"]
	}, {
		name: {
			'zh-tw': "火花"
		},

		damage: 20,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ヤクデ" },
	illustrator: "miki kudo",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "発熱した 体で 獲物を 締め上げる。 こんがり 焼けたら むしゃむしゃ いただくのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "ひのこ" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564195,
				tcgplayer: 596190,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [850],
}

export const localized = { ja }
export default card