import { Card } from "../../../interfaces"
import Set from "../DPs-Sd"

const card: Card = {
	set: Set,
	name: { ja: "ジバコイル" },
	illustrator: "Tomoaki Imakuni",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],
	stage: "Stage2",
	evolveFrom: { ja: "レアコイル" },
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ちょうでんじゆうどう" },
			effect: {
				ja: "自分の番に1回使える。自分のトラッシュの雷エネルギーまたは鋼エネルギーを1枚、自分のバトルポケモンにつける。その後、そのエネルギーをつけたポケモンに、ダメージカウンターを1個のせる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ジャイロボール" },
			damage: 60,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分をベンチポケモンと入れ替えてよい。その場合、相手プレイヤーは、相手をベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690534,
				tcgplayer: 609071,
			},
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690534,
				tcgplayer: 609071,
			},
		},
	],
	rarity: "None",
	dexId: [462],
}

export default card
