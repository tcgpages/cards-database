import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンM" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 15,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "MAGNET[マグネット]" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手に30ダメージ。ウラなら、自分のポケモン1匹に、弱点・抵抗力に関係なく、30ダメージ。" },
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
				cardmarket: 699059,
				tcgplayer: 605869,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699059,
				tcgplayer: 605869,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
