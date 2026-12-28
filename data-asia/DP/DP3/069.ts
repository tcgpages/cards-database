import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンZ" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 16,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ZERO[ゼロ]" },
			effect: {
				ja: "このポケモンがベンチにいて、自分の山札が1枚もないなら、自分の番に1回使える。このポケモンについているすべてのカードをトラッシュし、このポケモンを自分の山札にもどす。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分の場の「アンノーン」全員から、ダメージカウンターを好きなだけとる。その後、とったダメージカウンターと同じ数のダメージカウンターを、相手にのせる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698840 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698840 },
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
