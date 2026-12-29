import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "卡比獸"
	},

	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],

	description: {
		'zh-tw': "擁有一個結實的胃，即使吃了發霉腐爛的東西，也完全不會吃壞肚子。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "重磅衝擊"
		},

		damage: 80,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "カビゴン" },
	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],

	description: { ja: "頑丈な 胃袋は カビの 生えたものや 腐ったものを 食べても 壊れることはない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ヘビーインパクト" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564222,
				tcgplayer: 596217,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [143],
}

export const localized = { ja }
export default card