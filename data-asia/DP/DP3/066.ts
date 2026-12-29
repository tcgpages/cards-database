import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンO" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 12,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ONE[ワン]" },
			effect: {
				ja: "自分のベンチに、このポケモンとアンノーン「N」「E」がいて、自分の手札が1枚なら、自分の番に1回使える。自分の山札から、自分の手札が7枚になるようにカードを引く。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をねむりにする。" },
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
				cardmarket: 698835,
				tcgplayer: 605988,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698835,
				tcgplayer: 605988,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
