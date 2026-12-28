import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンR" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの ７ふしぎの ひとつ。" },
	stage: "Basic",
	level: 16,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "RETIRE[リタイヤ]" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。このポケモンと、このポケモンについているすべてのカードをトラッシュ（この効果はきぜつではない）。その後、自分の山札からカードを1枚引く。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			cost: [],
			effect: { ja: "自分の場の基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつけ替える。" },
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
				cardmarket: 698365,
				tcgplayer: 607011,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698365,
				tcgplayer: 607011,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
