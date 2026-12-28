import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "アンノーン!" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの ７ふしぎの ひとつ。" },
	stage: "Basic",
	level: 16,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "![エクスクラメーション]" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。コインを1回投げオモテなら、相手のポケモン1匹に、ダメージカウンターを2個のせる。ウラなら、自分のポケモン1匹に、ダメージカウンターを2個のせる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: "10+",
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。ウラなら、自分にも、弱点・抵抗力に関係なく、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698368 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698368,
				tcgplayer: 607009,
			},
		},
	],
	rarity: "Rare",
	dexId: [201],
}

export default card
