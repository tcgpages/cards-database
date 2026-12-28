import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンG" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 17,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "GUARD[ガード]" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。このポケモンについているすべてのカードをトラッシュし、このポケモンを「ポケモンのどうぐ」として、自分のポケモンにつける。このカードをつけているポケモンは、相手のワザの効果を受けない。（ポケモンについているかぎり、このカードは「ポケモンのどうぐ」としてあつかわれる。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 50,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分にダメージカウンターがのっているなら、このワザのダメージは「10」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698695,
				tcgplayer: 606804,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698695,
				tcgplayer: 606804,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
	suffix: "SP",
}

export default card
