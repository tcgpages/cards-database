import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ハブネーク" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "するどいキバ" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "どくどく" },
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。このワザでどくになったポケモンは、ポケモンチェックのときにのせるどくのダメージカウンターの数が2個になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765678 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765678 },
		},
	],
	rarity: "Rare",
	dexId: [336],
}

export default card
