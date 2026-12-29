import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンV" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの ７ふしぎの ひとつ。" },
	stage: "Basic",
	suffix: "V",
	level: 17,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "VACATION[バケーション]" },
			effect: {
				ja: "自分の番に1回使え、使ったら、自分の番は終わる。自分のポケモン全員から、ダメージカウンターをそれぞれ2個ずつとる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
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
				cardmarket: 698479,
				tcgplayer: 606938,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698479,
				tcgplayer: 606938,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
