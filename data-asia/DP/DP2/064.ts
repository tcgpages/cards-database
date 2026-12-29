import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンI" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 16,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ITEM[アイテム]" },
			effect: {
				ja: "自分のベンチに、このポケモンとアンノーン「T」「E」「M」がいるなら、自分の番に1回使える。山札の「トレーナー」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。この番に、すでに別のポケモンの「ITEM」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			cost: ["Colorless"],
			effect: {
				ja: "相手のエネルギーを1枚ウラにする。ウラになったカードは、効果を持たない特殊エネルギーとしてあつかい、無エネルギー1個ぶんとしてはたらく。次の相手の番の終わりに、そのカードをオモテにもどす。",
			},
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
				cardmarket: 699058,
				tcgplayer: 605823,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699058,
				tcgplayer: 605823,
			},
		},
	],
	rarity: "Rare",
	dexId: [201],
}

export default card
