import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンU" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの ７ふしぎの ひとつ。" },
	stage: "Basic",
	level: 15,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "UNSEEN[アンシーン]" },
			effect: { ja: "このポケモンがベンチにいるかぎり、自分のベンチの「アンノーン」全員は、相手のワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の好きなカードを1枚選び、トラッシュ。その後、山札を切る。" },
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
				cardmarket: 698367,
				tcgplayer: 607012,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698367,
				tcgplayer: 607012,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
