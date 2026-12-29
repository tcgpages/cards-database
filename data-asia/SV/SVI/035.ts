import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "コマタナ" },
	illustrator: "matazo",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "全身が 刃物の ポケモン。  戦いで 刃こぼれすると  河原の 石で 刃を とぐ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきさす" },
			damage: 10,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761055 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [624],
}

export default card
