import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "ミニリュウ" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "脱皮を 繰り返しては どんどん 大きくなる 生命力 あふれる ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Water", "Lightning"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732908 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 732909 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [147],
}

export default card
