import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "コノハナ" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "タネボー" },

	attacks: [
		{
			name: { ja: "いちゃもん" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "だましうち" },
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784081,
				tcgplayer: 612558,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784081,
				tcgplayer: 612558,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [274],
}

export default card
