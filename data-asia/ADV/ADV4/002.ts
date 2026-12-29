import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アーボック" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "アーボ" },

	attacks: [
		{
			name: { ja: "どくどく" },
			damage: 20,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784204,
				tcgplayer: 612865,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784204 },
		},
	],
	rarity: "Rare",
	dexId: [24],
}

export default card
