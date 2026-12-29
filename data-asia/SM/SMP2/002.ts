import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "フシギダネ" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "生まれたときから 背中に 不思議な タネが 植えてあって 体と ともに 育つという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "つるのムチ" },
			damage: 50,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596441 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [1],
}

export default card
