import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンT" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 14,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "THROW[スロー]" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の手札を1枚トラッシュする。その後、コインを1回投げオモテなら、相手のベンチポケモン1匹に、ダメージカウンターを2個のせる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのプレイヤーは、それぞれ、相手の手札を見て、カードを1枚選ぶ。その後、選んだカードを持ち主の山札にもどし、その山札を切る。（カードを選ぶのは自分から。）" },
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
				cardmarket: 699060,
				tcgplayer: 605870,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699060,
				tcgplayer: 605870,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
