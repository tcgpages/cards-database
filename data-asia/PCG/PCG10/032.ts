import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ラルトス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビンタ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "テレポートブレイク" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765707 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765707 },
		},
	],
	rarity: "Common",
	dexId: [280],
}

export default card
