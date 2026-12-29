import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "アンノーン?" },
	illustrator: "Kazuaki Aihara",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの ７ふしぎの ひとつ。" },
	stage: "Basic",
	level: 18,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "？[クエスチョン]" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。自分の手札のポケモンを1枚、ウラにして、おく。その後、相手プレイヤーは、そのポケモンのタイプを答える。ウラにしたカードをオモテにして、不正解なら、自分は自分の山札からカードを1枚引く。その後、おいたカードを、自分の手札にもどす。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			cost: [],
			effect: { ja: "自分の手札を2枚までトラッシュ。その後、自分の山札から、トラッシュした枚数ぶん、カードを引く。" },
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
				cardmarket: 698482,
				tcgplayer: 606937,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698482,
				tcgplayer: 606937,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
