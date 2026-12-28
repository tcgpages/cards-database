import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "クロバット" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴルバット" },

	attacks: [
		{
			name: { ja: "トリックブロー" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "さんばいどく" },
			damage: 10,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 783915,
				tcgplayer: 612500,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 783915,
				tcgplayer: 612500,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [169],
}

export default card
