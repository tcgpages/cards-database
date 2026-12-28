import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "ドッコラー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "角材を 振り回して 戦う。 重い 角材を 苦も なく 持つようになると 進化は 近い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 30,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569881 },
		},
	],
	rarity: "None",
	dexId: [532],
}

export default card
