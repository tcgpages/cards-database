import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンW" },
	illustrator: "Kazuaki Aihara",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの ７ふしぎの ひとつ。" },
	stage: "Basic",
	level: 21,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "WALL[ウォール]" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、自分のポケモン全員が受ける、相手のワザのダメージは、すべて「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698480,
				tcgplayer: 606939,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698480,
				tcgplayer: 606939,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
