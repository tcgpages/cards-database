import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "ブーバー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "えんまく" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "スモッグ" },
			damage: 20,
			cost: ["Fire", "Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744597,
				tcgplayer: 591914,
			},
		},
	],
	rarity: "None",
	dexId: [126],
}

export default card
