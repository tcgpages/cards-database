import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンF" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 13,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "FAKE[フェイク]" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。コインを1枚、相手プレイヤーに見せないように、バトル場の横におき、手でかくす。その後、相手プレイヤーは、そのコインがオモテかウラか答える。不正解なら、自分は、自分の山札からカードを1枚引く。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "のぞむなら、コインを1回投げてよい。オモテなら、このワザのダメージは「30」になる。ウラなら、このワザは失敗。" },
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
				cardmarket: 698694,
				tcgplayer: 606803,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698694,
				tcgplayer: 606803,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
