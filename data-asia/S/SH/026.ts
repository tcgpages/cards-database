import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "火爆猴"
	},

	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: {
		'zh-tw': "和其他的寶可夢比起來，牠的腦血管特別結實，就算一直發怒也能活得好好的。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			'zh-tw': "毅力拳"
		},

		effect: {
			'zh-tw': "若對手的戰鬥寶可夢為「寶可夢【V】」，則增加60點傷害。"
		},

		damage: "30+",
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
	name: { ja: "オコリザル" },
	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "他の ポケモンよりも 脳内の 血管が 丈夫なので 怒り 続けても 元気で いられるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "マンキー" },

	attacks: [
		{
			name: { ja: "こんじょうパンチ" },
			damage: "30+",
			cost: ["Fighting"],
			effect: { ja: "相手のバトルポケモンが「ポケモンV」なら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564210 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [57],
}

export const localized = { ja }
export default card