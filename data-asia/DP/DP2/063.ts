import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンE" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 18,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "EQUIP[イクイップ]" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。このポケモンについているすべてのカードをトラッシュし、このポケモンを「ポケモンのどうぐ」として、自分のポケモンにつける。このカードをつけているポケモンの最大HPは「10」大きくなる。（ポケモンについているかぎり、このカードは「ポケモンのどうぐ」としてあつかわれる。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、相手プレイヤーの投げるコインは、すべてウラとしてあつかう。" },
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
				cardmarket: 699057,
				tcgplayer: 605868,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699057,
				tcgplayer: 605868,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
