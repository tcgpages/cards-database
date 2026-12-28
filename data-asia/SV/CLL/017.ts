import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "ミルタンク" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いやしのミルク" },
			cost: [],
		},
		{
			name: { ja: "れんぞくころがり" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744608,
				tcgplayer: 591925,
			},
		},
	],
	rarity: "None",
	dexId: [241],
}

export default card
