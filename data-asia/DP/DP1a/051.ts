import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンB" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 12,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "BOUNCE[バウンス]" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。コインを1回投げオモテなら、自分の「アンノーン」1匹についているカードをすべてトラッシュし、そのポケモンを自分の山札にもどす。その後、山札を切る。",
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
