import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "ヒメグマ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "甘い ミツを 手のひらに 染み込ませて いつも なめている。 ヒメグマによって 味が 違う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みつをなめる" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567613,
				tcgplayer: 602862,
			},
		},
	],
	rarity: "Common",
	dexId: [216],
}

export default card
