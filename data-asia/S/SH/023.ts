import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "捷拉奧拉"
	},

	illustrator: "Teeziro",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: {
		'zh-tw': "會用與落雷相同的速度急速接近敵人，然後用銳利的爪子把對手撕碎。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "瘋狂伏特"
		},

		effect: {
			'zh-tw': "這隻寶可夢也受到20點傷害。"
		},

		damage: 70,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ゼラオラ" },
	illustrator: "Teeziro",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "雷が 落ちるのと 同じ 速さで 敵に 急接近。 鋭い ツメで 八つ裂きに する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ワイルドボルト" },
			damage: 70,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564207,
				tcgplayer: 596202,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [807],
}

export const localized = { ja }
export default card