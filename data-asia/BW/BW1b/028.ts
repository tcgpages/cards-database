import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ドッコラー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "いつも 角材を 抱えている。 建築 現場に 現れて 工事を 手伝う ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569962,
				tcgplayer: 600893,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569962,
				tcgplayer: 600893,
			},
		},
	],
	rarity: "Common",
	dexId: [532],
}

export default card
