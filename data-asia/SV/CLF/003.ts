import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "フシギソウ" },

	attacks: [
		{
			name: { ja: "ソーラービーム" },
			damage: 60,
			cost: ["Grass", "Grass", "Grass", "Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743167,
				tcgplayer: 591945,
			},
		},
	],
	rarity: "None",
	dexId: [3],
}

export default card
