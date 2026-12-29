import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "基本火能量"
	},

	category: "Energy",
	energyType: "Special",
	regulationMark: "G"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "基本炎エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 571576 },
		},
	],
	rarity: "None",
}

export const localized = { ja }
export default card