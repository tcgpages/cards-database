import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ヒノアラシ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "おくびょうな せいかく。 おどろくと せなかの ほのおが いちだんと つよく もえあがる。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "ひだね" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699017,
				tcgplayer: 605765,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699017,
				tcgplayer: 605765,
			},
		},
	],
	rarity: "Common",
	dexId: [155],
}

export default card
