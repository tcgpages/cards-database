import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ダークライex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "やみのかぜ" },
			damage: 40,
			cost: ["Darkness", "Colorless"],
		},
		{
			name: { ja: "ナイトインパクト" },
			damage: 110,
			cost: ["Darkness", "Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 761054 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [491],
}

export default card
