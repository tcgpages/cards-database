import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "フシギソウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "フシギダネ" },

	attacks: [
		{
			name: { ja: "つるのむち" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
		},
		{
			name: { ja: "どくのこな" },
			damage: 20,
			cost: ["Grass", "Grass", "Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743166,
				tcgplayer: 591944,
			},
		},
	],
	rarity: "None",
	dexId: [2],
}

export default card
