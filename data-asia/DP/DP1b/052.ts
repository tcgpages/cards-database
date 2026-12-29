import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンA" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 15,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ANALYZE[アナライズ]" },
			effect: { ja: "このポケモンがベンチにいるなら、自分の番に1回使える。自分の山札のカードを上から2枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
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
