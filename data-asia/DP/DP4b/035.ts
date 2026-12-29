import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンP" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 17,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "PUT[プット]" },
			effect: { ja: "このポケモンがベンチにいるなら、自分の番に1回使える。「アンノーン」以外の自分のポケモン1匹に、ダメージカウンターを1個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: "20+",
			cost: ["Psychic"],
			effect: { ja: "おたがいの山札の上から、カードをそれぞれ1枚ずつトラッシュし、その中の「アンノーン」の枚数×20ダメージを追加。" },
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
				cardmarket: 698625,
				tcgplayer: 606874,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698625,
				tcgplayer: 606874,
			},
		},
	],
	rarity: "Rare",
	dexId: [201],
}

export default card
