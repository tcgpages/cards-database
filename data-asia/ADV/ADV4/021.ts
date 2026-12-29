import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団のコータス" },
	illustrator: "K Hoshiba",
	category: "Pokemon",
	hp: 80,
	types: ["Fire", "Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マグマやき" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "ばくふう" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784223,
				tcgplayer: 612839,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784223,
				tcgplayer: 612839,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [324],
}

export default card
