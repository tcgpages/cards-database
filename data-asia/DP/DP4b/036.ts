import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンQ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 30,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 15,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "QUICK[クイック]" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。このポケモンについているすべてのカードをトラッシュし、このポケモンを「ポケモンのどうぐ」として、自分のポケモンにつける。このカードをつけているポケモンのにげるエネルギーは、1個ぶん少なくなる。（ポケモンについているかぎり、このカードは「ポケモンのどうぐ」としてあつかわれる。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698626,
				tcgplayer: 606875,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698626,
				tcgplayer: 606875,
			},
		},
	],
	rarity: "Common",
	dexId: [201],
}

export default card
