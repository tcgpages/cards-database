import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンK" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 15,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "KIND[カインド]" },
			effect: { ja: "自分の番に1回使える。相手のバトルポケモン1匹から、ダメージカウンターを2個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 20,
			cost: ["Psychic"],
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
				cardmarket: 698833,
				tcgplayer: 605986,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698833,
				tcgplayer: 605986,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
