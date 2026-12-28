import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "チャーレム" },
	illustrator: "Tomoaki Imakuni",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "アサナン" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "やるきのオーラ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、おたがいのバトルポケモン全員の、バトルポケモンに与えるワザによるダメージは、すべて「+10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "パンチ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "まわしげり" },
			damage: 40,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765724 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765724 },
		},
	],
	rarity: "Uncommon",
	dexId: [308],
}

export default card
