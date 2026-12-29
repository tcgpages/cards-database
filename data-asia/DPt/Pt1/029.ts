import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "テッポウオ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "はねる" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "びちびち" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678612,
				tcgplayer: 607036,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678612,
				tcgplayer: 607036,
			},
		},
	],
	rarity: "Common",
	dexId: [223],
}

export default card
