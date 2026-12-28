import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ヤジロン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 19,

	attacks: [
		{
			name: { ja: "かいてんアタック" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "クイックターン" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677596,
				tcgplayer: 607371,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677596,
				tcgplayer: 607371,
			},
		},
	],
	rarity: "Common",
	dexId: [343],
}

export default card
