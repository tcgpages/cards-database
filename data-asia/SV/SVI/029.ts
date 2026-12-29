import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "アサナン" },
	illustrator: "GOTO minori",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "毎日 ヨガの 修行を 欠かさない。 瞑想を することで 精神力を 高めている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 10,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761049 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [307],
}

export default card
