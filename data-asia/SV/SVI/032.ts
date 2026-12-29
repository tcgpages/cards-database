import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオex" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 250,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 50,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "はどうナックル" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 761052,
				tcgplayer: 593394,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [448],
}

export default card
