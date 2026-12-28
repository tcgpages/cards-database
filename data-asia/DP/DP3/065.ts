import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンN" },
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
			name: { ja: "NOD[ノッド]" },
			effect: {
				ja: "自分のベンチに、このポケモンとアンノーン「O」「D」がいるなら、自分の番に1回使える。サイドを1枚とるかとらないか、相手プレイヤーにたずねる。相手プレイヤーがサイドをとったなら、自分もサイドを1枚とる。とらないなら、自分は、山札からカードを1枚引く。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をやけどにする。" },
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
				cardmarket: 698834,
				tcgplayer: 605987,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698834 },
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
