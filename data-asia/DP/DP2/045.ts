import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ネオラント" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ふかい うみの そこで くらす。 4まいの ひれの もようを ひからせ えものを おびきよせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ケイコウオ" },
	level: 34,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ルアーリング" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。最大HPが「100」以上の相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ぎゃくすいりゅう" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の水エネルギー×10ダメージを追加。その後、自分の水エネルギーをすべて、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699039,
				tcgplayer: 605805,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699039,
				tcgplayer: 605805,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [457],
}

export default card
