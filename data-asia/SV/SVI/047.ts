import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "グルトン" },
	illustrator: "REND",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "一日中 エサを 探す。 優れた 嗅覚を 持つが エサ探し 以外に 使わない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うしろげり" },
			damage: 30,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761067,
				tcgplayer: 593409,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [915],
}

export default card
