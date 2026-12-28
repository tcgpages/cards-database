import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "サンド" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ころがりタックル" },
			damage: 30,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743172,
				tcgplayer: 591950,
			},
		},
	],
	rarity: "None",
	dexId: [27],
}

export default card
