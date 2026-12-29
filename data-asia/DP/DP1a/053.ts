import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンD" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 14,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "DRAW[ドロー]" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。コインを1回投げオモテなら、おたがいのプレイヤーは、それぞれ、のぞむなら、自分の山札からカードを1枚引いてよい。（カードを引くのは自分から。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
