import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "ノコッチ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "よんでにげる" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "スネークフラッシュ" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744606,
				tcgplayer: 591923,
			},
		},
	],
	rarity: "None",
	dexId: [206],
}

export default card
