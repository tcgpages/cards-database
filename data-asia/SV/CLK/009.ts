import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "フリーザー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フリーズドライ" },
			damage: 30,
			cost: ["Water", "Water", "Water"],
		},
		{
			name: { ja: "ふぶき" },
			damage: 50,
			cost: ["Water", "Water", "Water", "Water"],
		},
	],

	weaknesses: [],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744634,
				tcgplayer: 591883,
			},
		},
	],
	rarity: "None",
	dexId: [144],
}

export default card
