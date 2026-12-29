import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "戽斗尖梭"
	},

	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: {
		'zh-tw': "會旋轉著自己的尾鰭一口氣突擊。能夠以超過１００節的速度貫穿獵物。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			'zh-tw': "突刺"
		},

		damage: 50,
		cost: ["Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "カマスジョー" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "尾びれを 回転させ 一気に 突撃。 １００ノットを 超える 速度で 獲物を つらぬくぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "サシカマス" },

	attacks: [
		{
			name: { ja: "つきさす" },
			damage: 50,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564202,
				tcgplayer: 596197,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [847],
}

export const localized = { ja }
export default card