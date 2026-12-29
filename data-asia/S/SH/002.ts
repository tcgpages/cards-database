import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "朽木妖"
	},

	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: {
		'zh-tw': "腳尖伸出來的根鬚能連結森林中的樹木，並且自由自在地加以操縱。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			'zh-tw': "重摑"
		},

		damage: 40,
		cost: ["Grass", "Colorless"]
	}, {
		name: {
			'zh-tw': "木槌"
		},

		damage: 90,
		cost: ["Grass", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "オーロット" },
	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "足の 先から 細い 根っこを 伸ばして 森の 木々と 結びつき 自在に 操る 力を もつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ボクレー" },

	attacks: [
		{
			name: { ja: "ひっぱたく" },
			damage: 40,
			cost: ["Grass", "Colorless"],
		},
		{
			name: { ja: "ウッドハンマー" },
			damage: 90,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564186,
				tcgplayer: 596181,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [709],
}

export const localized = { ja }
export default card