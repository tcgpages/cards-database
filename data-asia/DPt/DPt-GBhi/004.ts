import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "コイキング" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "ながねん いきた コイキングは はねるだけで やまをも こえるが わざのいりょくは よわいまま。" },
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "はねまくる" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678461,
				tcgplayer: 608959,
			},
		},
	],
	rarity: "None",
	dexId: [129],
}

export default card
